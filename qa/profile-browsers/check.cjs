// Exercise the published client in fresh profiles. All account data and authentication
// requests are local fixtures. No Supabase operations or real credentials are used.
const {chromium, firefox} = require("playwright");
const assert = require("node:assert/strict");
const {randomUUID} = require("node:crypto");

const engine = process.argv[2];
const site = "https://odanemaestro.github.io/sparkcxc/?v=5e8bc6f1bd";
const expectedBundle = "index-B16Cdbz8.js";
const scenarios = [
  ["student",320], ["student",390], ["student",820], ["student",1440],
  ["student",844,390], ["tutor",375], ["tutor",820], ["tutor",1440],
  ["parent",375], ["parent",1366], ["admin",360], ["admin",1366]
];

async function exercise(browser, role, width, height=844) {
  const narrow = width < 900;
  const page = await browser.newPage({
    viewport:{width,height}, isMobile:narrow && engine !== "firefox", hasTouch:narrow,
    serviceWorkers:"block", colorScheme:[390,820,1366].includes(width) ? "dark" : "light"
  });
  page.setDefaultTimeout(15000);
  const errors = [];
  const user = {id:randomUUID(),email:"a.long.example.address.for.profile.layout@example.invalid",
    email_confirmed_at:new Date().toISOString(),user_metadata:{spark_tour_v1:"seen"},app_metadata:{},factors:[]};
  const profile = {id:user.id,name:"Demo User",role:role==="tutor"?"student":role,account_type:role,is_admin:role==="admin"};
  const exp = Math.floor(Date.now()/1000)+3600;
  const encode = value => Buffer.from(JSON.stringify(value)).toString("base64url");
  const session = aal => ({user,access_token:[encode({typ:"JWT"}),encode({sub:user.id,exp,aal}),"dGVzdA"].join("."),
    expires_at:exp,expires_in:3600,refresh_token:"mock",token_type:"bearer"});
  const publicReads=[];
  let verified = 0, cancelled = 0, profileReads = 0;
  const dashboard = role==="student" || role==="tutor";
  page.on("pageerror", e => errors.push(e.message.slice(0,120)));
  await page.routeWebSocket("**/*", () => {});
  await page.route("**/*", async route => {
    const req=route.request(), url=new URL(req.url()), path=url.pathname;
    if(["https://odanemaestro.github.io","https://fonts.googleapis.com","https://fonts.gstatic.com"].includes(url.origin) && req.method()==="GET") return route.continue();
    if(!url.hostname.endsWith(".supabase.co")) return route.abort();
    if (["/rest/v1/rpc/spark_get_subject_catalog","/rest/v1/questions","/rest/v1/topics","/rest/v1/tutors"].includes(path)) publicReads.push(path);
    const json = data => route.fulfill({json:data});
    if(path==="/auth/v1/user") return json(user);
    if(path==="/auth/v1/factors" && req.method()==="POST") {
      const factor={id:randomUUID(),factor_type:"totp",status:"unverified",friendly_name:"SPARK device 1"};
      user.factors=[factor];
      return json({...factor,type:"totp",totp:{secret:"DEMO".repeat(10),
        qr_code:'<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><rect width="180" height="180" fill="gray"/></svg>'}});
    }
    if(path.startsWith("/auth/v1/factors/")) {
      if(req.method()==="DELETE") {user.factors=[]; cancelled++; return json({});}
      if(path.endsWith("/challenge")) return json({id:randomUUID(),expires_at:exp});
      if(path.endsWith("/verify")) {
        if(req.postDataJSON().code!=="123456") return route.fulfill({status:400,json:{message:"Invalid demo code"}});
        user.factors[0].status="verified"; verified++;
        return json(session("aal2"));
      }
    }
    if(path==="/rest/v1/profiles") {
      profileReads++;
      return json(req.headers().accept?.includes("object") ? profile : [profile]);
    }
    if(path==="/rest/v1/tutors" && role==="tutor")
      return json([{id:"demo",status:"approved",user_id:user.id,bio:"Example tutor",subjects:[]}]);
    return json([]);
  });
  // Only the test tab gets the synthetic browser state. Auth requests are intercepted above.
  const seed = async () => page.addInitScript(s=>{
    if(window.top===window && location.origin==="https://odanemaestro.github.io")
      sessionStorage.setItem("sb-ymnfexzyjtvjkufcefmf-auth-token", JSON.stringify(s));
  },session("aal1"));
  const activate = async locator => {
    if(narrow) await locator.tap();
    else {await locator.focus(); await page.keyboard.press("Enter");}
  };
  const button = page.getByRole("button",{name:/Two-factor authentication/});
  const dialog = page.getByRole("dialog",{name:"Two-factor authentication"});
  const codeField = dialog.getByLabel(/6-digit/);
  const enable = dialog.getByText("Verify and enable");
  const start = async () => {
    await activate(button);
    await dialog.getByText("Set up authenticator").click();
    await dialog.locator("summary").click();
    await dialog.locator("code").waitFor();
    assert.equal(await dialog.locator("code").textContent(),"DEMO".repeat(10));
    await page.waitForFunction(()=>document.querySelector("dialog img")?.naturalWidth>0);
    assert(await enable.isDisabled());
    const dimensions = await dialog.evaluate(el=>[el.clientWidth,el.scrollWidth,el.clientHeight,innerHeight]);
    assert(dimensions[1]<=dimensions[0]+1 && dimensions[2]<=dimensions[3],dimensions.join("/"));
  };
  try {
    await seed();
    await page.goto(site+(role==="admin"?"#/admin":"#/dashboard"),{waitUntil:"domcontentloaded"});
    assert.equal(await page.locator('script[src*="'+expectedBundle+'"]').count(),1,"Unexpected deployed bundle");
    if(dashboard) {
      const tab = page.getByRole("button",{name:"My profile",exact:true});
      await activate(tab);
      await button.waitFor();
      assert(page.url().endsWith("#/dashboard/profile"));
      await page.reload({waitUntil:"domcontentloaded"});
      await button.waitFor();
      assert(page.url().endsWith("#/dashboard/profile"));
      await page.waitForFunction(()=>{
        const box=document.querySelector('.dash-nav-item[aria-current="page"]')?.getBoundingClientRect();
        return box && box.right<=innerWidth+1 && box.left>=-1;
      });
      if(role==="tutor") await page.getByText("Public tutor profile").waitFor();
    }
    await button.scrollIntoViewIfNeeded();
    const box=await button.boundingBox();
    assert(box && box.x>=-1 && box.x+box.width<=width+1 && box.height>=44,JSON.stringify(box));
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"Page overflow");
    await start();
    await dialog.getByText("Cancel").click();
    await dialog.waitFor({state:"hidden"});
    assert.equal(cancelled,1);
    if(!narrow) assert(await button.evaluate(el=>document.activeElement===el),"Keyboard focus lost");
    await start();
    await codeField.fill("000000");
    await enable.click();
    await dialog.getByRole("alert").waitFor();
    assert.equal(verified,0);
    await codeField.fill("123456");
    await enable.click();
    await dialog.getByText("Two-step verification is on.").waitFor();
    assert.equal(verified,1);
    await dialog.getByText("Close",{exact:true}).click();
    await dialog.waitFor({state:"hidden"});
    if(dashboard) assert(page.url().endsWith("#/dashboard/profile"));
    // Simulate return with a first-factor session. Profile data must stay hidden until verified.
    if(role==="student") {
      const before=profileReads;
      const beforeCatalog=publicReads.length;
      await page.reload({waitUntil:"domcontentloaded"});
      await page.getByText("Verify your sign-in").waitFor();
      assert.equal(await button.count(),0);
      assert.equal(profileReads,before);
      assert.equal(publicReads.length,beforeCatalog,"Reads must wait for verification");
      await page.getByLabel(/6-digit/).fill("123456");
      await page.getByRole("button",{name:"Continue",exact:true}).click();
      await button.waitFor();
      assert.equal(verified,2);
      const readAfterVerification=publicReads.slice(beforeCatalog);
      for (const name of ["rpc/spark_get_subject_catalog","questions","topics"]) {
        assert.equal(readAfterVerification.filter(p=>p==="/rest/v1/"+name).length,1,name+" must load once");
      }
    }
    assert.deepEqual(errors,[]);
    console.log("PASS",engine,role,width,height);
  } finally {await page.close();}
}

(async()=>{
  const browser = engine==="firefox"?await firefox.launch():await chromium.launch({channel:engine==="edge"?"msedge":"chrome"});
  console.log("Browser",engine,browser.version(),expectedBundle);
  let failures=0;
  try {
    for(const scenario of scenarios) {
      try {await exercise(browser,...scenario);}
      catch(e){failures++; console.error("FAIL",engine,scenario.join("/"),String(e.stack).slice(0,540));}
      if(failures>=3) break;
    }
    assert.equal(failures,0);
  } finally { await browser.close(); }
})().catch(error=>{console.error(error.message);process.exitCode=1;});
