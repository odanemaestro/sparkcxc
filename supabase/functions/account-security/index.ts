import { createClient } from "npm:@supabase/supabase-js@2.89.0";

const headers = {
  "Content-Type": "application/json",
  "Cache-Control": "no-store",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers });
const hex = (bytes: Uint8Array) => Array.from(bytes, n => n.toString(16).padStart(2, "0")).join("");
const digest = async (value: string) =>
  hex(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value))));
const uuid = (s: unknown) => typeof s === "string" && /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(s);
const url = Deno.env.get("SUPABASE_URL")!;
const secret = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ||
  JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}").default;
const backend = createClient(url, secret, {auth:{persistSession:false, autoRefreshToken:false}});

async function deliver(item: string, proof: string) {
  async function mail(outcome: string) {
    const {data,error} = await backend.rpc("spark_security_mail", {item,proof,outcome});
    if (error) throw new Error("Delivery unavailable");
    return data;
  }
  // Only the database scheduler has the short-lived proof. It chooses both
  // the verified destination and the event. Never accept either in a POST.
  const job = await mail("read");
  if (!job?.recipient) return json({error:"denied"},403);
  const key = Deno.env.get("RESEND_API_KEY");
  const from = Deno.env.get("SECURITY_FROM_EMAIL") || Deno.env.get("REPORT_FROM_EMAIL");
  let status = "Mail configuration missing";
  if (key && from) {
    const reset = ["Recovery approved","Recovered with backup code"].includes(job.event);
    const next = reset ? "Sign in again and set up your new authenticator in Profile → Two-factor authentication."
      : job.event === "Recovery requested" ? "Your authenticator is still required. Your request expires after 48 hours."
      : "You can review recent security activity in Profile → Two-factor authentication.";
    const body = [
      job.event + " on " + new Date(job.time).toUTCString() + ".", next,
      "If you didn’t make this change, secure your email account, change your SPARK password and contact SPARK support immediately.",
      "Never share a password, authenticator code or recovery code with anyone, including SPARK staff.",
      "https://odanemaestro.github.io/sparkcxc/#/contact"
    ].join("\n\n");
    try {
      const result = await fetch("https://api.resend.com/emails", {
        method:"POST", signal:AbortSignal.timeout(9000),
        headers:{Authorization:"Bearer "+key,"Content-Type":"application/json","Idempotency-Key":"security/"+item},
        body:JSON.stringify({from,to:[job.recipient],subject:"SPARK security • "+job.event,text:body})
      });
      status = result.ok && (await result.json()).id ? "sent" : "Mail provider HTTP "+result.status;
    } catch { status = "Mail provider unavailable"; }
  }
  await mail(status);
  return json({saved:status==="sent"},status==="sent"?200:503);
}

Deno.serve(async req => {
  if (req.method === "OPTIONS") return new Response("ok",{headers});
  if (req.method !== "POST") return json({error:"invalid"},405);
  try {
    if (!req.headers.get("content-type")?.startsWith("application/json") ||
        Number(req.headers.get("content-length"))>24000) return json({error:"invalid"},400);
    const raw = await req.text();
    if (raw.length>24000) return json({error:"invalid"},413);
    const input = JSON.parse(raw);
    const action = input?.action;
    if (action === "deliver" && uuid(input.id) && uuid(input.key)) return await deliver(input.id,input.key);
    const run = async (actor:string|null,sid:string|null,assurance:string|null,payload:object) => {
      const {data,error} = await backend.rpc("spark_account_security",{operation:action,actor,sid,assurance,payload});
      if (error || !data) throw new Error("Unavailable");
      return data;
    };
    if (action === "contact") {
      if (["name","email","topic","message"].some(k=>typeof input[k]!=="string") ||
          /[\r\n]/.test(input.name+input.email+input.topic)) return json({error:"invalid"});
      const {name,email,topic,message} = input;
      const address = req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
      const source = await digest("support:"+new Date().toISOString().slice(0,10)+":"+address);
      return json(await run(null,null,null,{name,email,topic,message,source}));
    }
    if (!["issue","request","recover","history","approve","deny","inbox","resolve"].includes(action))
      return json({error:"invalid"},400);
    const bearer = req.headers.get("Authorization")?.match(/^Bearer (\S+)$/i)?.[1];
    if (!bearer) return json({error:"denied"},401);
    const {data,error} = await backend.auth.getUser(bearer);
    if (error || !data.user) return json({error:"denied"},401);
    // Read claims only after Auth validates the exact bearer, including its signature.
    const {sub,session_id,aal,role} = JSON.parse(atob(bearer.split(".")[1].replace(/-/g,"+").replace(/_/g,"/")));
    if (role!=="authenticated" || data.user.id!==sub || !uuid(session_id) || !["aal1","aal2"].includes(aal))
      return json({error:"denied"},403);
    const execute = (payload:object) => run(sub,session_id,aal,payload);
    const hashCode = (code:string) => digest("SPARK recovery v1:"+sub+":"+code);
    if (action==="issue") {
      const codes = Array.from({length:10},()=>hex(crypto.getRandomValues(new Uint8Array(16))));
      const result = await execute({hashes:await Promise.all(codes.map(hashCode))});
      return json(result.saved ? {codes:codes.map(c=>c.toUpperCase().match(/.{4}/g)!.join("-"))} : result);
    }
    if (action==="recover") {
      const code = String(input.code || "").toLowerCase().replace(/[\s-]/g,"");
      if (!/^[a-f0-9]{32}$/.test(code)) return json({error:"code"});
      return json(await execute({hash:await hashCode(code)}));
    }
    if (["approve","deny","resolve"].includes(action)) {
      if (!uuid(input.id)) return json({error:"invalid"});
      return json(await execute({id:input.id,verified:input.verified===true,note:String(input.note||"")}));
    }
    return json(await execute({}));
  } catch {
    return json({error:"unavailable"},503);
  }
});
