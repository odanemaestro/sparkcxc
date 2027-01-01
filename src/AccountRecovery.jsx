import React, { useState } from "react";

const errors = {
  denied:"You don’t have access to this action. Sign in again and try once more.",
  invalid:"Check the details you entered and try again.",
  limit:"Too many attempts. Please wait before trying again.",
  code:"That recovery code didn’t work. Check it against your latest set.",
  recent:"Please sign out and sign in again before continuing.",
  admin_mfa:"Set up two-factor authentication in your profile and sign in with it to open the inbox.",
  stale:"This message is no longer open. Refresh the inbox."
};
export async function securityRequest(client, action, fields = {}) {
  let result;
  try {
    const {data,error} = await client.functions.invoke("account-security",{body:{...fields,action}});
    if (!error) result=data;
  } catch { /* Never render provider errors or echo form data. */ }
  if (result?.error && Object.hasOwn(errors,result.error)) throw new Error(errors[result.error]);
  const ok = action==="issue" ? result?.codes?.length===10 :
    action==="history" || action==="inbox" ? Array.isArray(result?.history) : result?.saved===true;
  if (!ok) throw new Error(action==="contact" ? "We couldn’t confirm delivery. Your message is still here. Try again shortly."
    : "We couldn’t confirm that change. Check your connection and try again.");
  return result;
}

export function LostAuthenticator({ security, cancel }) {
  const [code,setCode]=useState("");
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [state,setState]=useState("closed");
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await security("recover",{code});
      setCode("");
      setState("reset");
    } catch(e) { setError(e.message); }
    finally { setBusy(false); }
  }
  if (state==="reset") return <div role="status">
    <h2>Account recovered</h2>
    <p>Your old authenticators and codes have been removed. Sign in again, then go to Profile → Two-factor authentication to protect your account with a new device.</p>
    <button onClick={cancel}>Return to sign-in</button>
  </div>;
  return <>
    <button type="button" className="secondary" aria-expanded={state!=="closed"} disabled={busy}
      onClick={()=>{setError("");setCode("");setState(state==="closed"?"open":"closed");}}>Lost your authenticator?</button>
    {state==="open" && <section className="recovery-block">
      <h2>Use a recovery code</h2>
      <p>If you set up a backup authenticator, select it above and use its six-digit code. Otherwise, enter one of your saved recovery codes here.</p>
      <p>This signs you out everywhere and removes all authenticators and remaining codes. Set up a new device after you sign in again.</p>
      <form onSubmit={submit}>
        <label>Recovery code
          <input className="backup-input" autoComplete="off" spellCheck={false} maxLength={64}
            value={code} onChange={e=>setCode(e.target.value)} required disabled={busy}/>
        </label>
        <button disabled={busy||!/^[a-f0-9]{32}$/i.test(code.replace(/[\s-]/g,""))}>Reset with recovery code</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <details>
        <summary>Can’t find your codes?</summary>
        <p>Check your downloads or password manager for SPARK-recovery-codes.txt. If your authenticator has a backup, restore it on your new device.</p>
        <p>Without an authenticator or a saved recovery code, you can’t regain access. SPARK staff can’t turn off two-factor authentication for you.</p>
      </details>
    </section>}
  </>;
}

export function BackupCodes({codes,onDone,titleId}) {
  function save() {
    const file = new Blob(["SPARK recovery codes\nStore privately. Each reset retires the whole set.\n\n"+codes.join("\n")],{type:"text/plain"});
    const link=document.createElement("a");
    link.href=URL.createObjectURL(file);
    link.download="SPARK-recovery-codes.txt";
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  }
  return <section className="recovery-block">
    <h2 id={titleId}>Save your recovery codes</h2>
    <p>Keep these somewhere safe away from your phone. You’ll only see them once. Using one resets your authenticators and retires this whole set.</p>
    <div className="backup-list">{codes.map(c=><code key={c}>{c}</code>)}</div>
    <button onClick={save}>Download codes</button>
    <button className="secondary" onClick={onDone}>I’ve saved my codes</button>
  </section>;
}

const date = value => new Date(value).toLocaleString();
export function SecurityHistory({events}) {
  return <details className="recovery-block">
    <summary>Recent security activity</summary>
    {!events?.length && <p>No recent activity.</p>}
    {events?.map((event,index)=><div className="recovery-event" key={index}>
      <strong>{event.event}</strong>
      <time dateTime={event.occurred_at}>{date(event.occurred_at)}</time>
      {event.email && <div>{event.email}</div>}
      {event.reviewer && <small>Reviewer {event.reviewer} · {event.review_note}</small>}
      {event.delivery_error && <p>Security email · {event.delivery_error}</p>}
    </div>)}
  </details>;
}

export function SupportInbox({security}) {
  const [data,setData]=useState(null);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [message,setMessage]=useState("");
  async function run(action,fields) {
    if (busy) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      if (action!=="inbox") {
        await security(action,fields);
        setMessage("Message resolved.");
      }
      setData(await security("inbox"));
    } catch(e) { setError(e.message); }
    finally { setBusy(false); }
  }
  return <section className="support-inbox">
    <h2>Support inbox</h2>
    <button disabled={busy} onClick={()=>run("inbox")}>{busy?"Loading…":data?"Refresh inbox":"Open inbox"}</button>
    {message && <p role="status">{message}</p>}
    {error && <p role="alert">{error}</p>}
    {data && <>
      <h3>Contact messages</h3>
      {!data.messages.length && <p>No open messages.</p>}
      {data.messages.map(m=><article key={m.id}>
        <strong>{m.topic} · {m.name}</strong><time>{date(m.created_at)}</time>
        <p>{m.message}</p>
        <a href={"mailto:"+encodeURIComponent(m.email).replace("%40","@")}>Reply to {m.email}</a>
        <button disabled={busy} onClick={()=>run("resolve",{id:m.id})}>Mark resolved</button>
      </article>)}
    </>}
  </section>;
}
