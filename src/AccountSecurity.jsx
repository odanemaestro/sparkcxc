import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { authMessage } from "./lib/authSecurity";
import { LostAuthenticator, BackupCodes, SecurityHistory } from "./AccountRecovery";
import "./accountSecurity.css";

function CodeForm({ auth, factors, onVerified, label, onBusy }) {
  const [selected, setSelected] = useState(factors[0].id);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const factorId = factors.some(f => f.id === selected) ? selected : factors[0].id;
  async function verify(event) {
    event.preventDefault();
    if (busy || !/^\d{6}$/.test(code)) return;
    setBusy(true);
    onBusy?.(true);
    setError("");
    try {
      const result = await auth.mfa.challengeAndVerify({ factorId, code });
      if (result.error) throw result.error;
      await onVerified?.(factorId);
    } catch (e) {
      setError(e?.status === 429 ? authMessage(e) : "Couldn’t verify the code. Check the device and try a fresh code.");
      setCode("");
    } finally { setBusy(false); onBusy?.(false); }
  }
  return <form onSubmit={verify}>
    {factors.length > 1 && <label>Authenticator
      <select disabled={busy} value={factorId} onChange={e => { setSelected(e.target.value); setCode(""); }}>
        {factors.map((factor,i) => <option key={factor.id} value={factor.id}>{factor.friendly_name || "Device " + (i+1)}</option>)}
      </select>
    </label>}
    <label>6-digit authenticator code
      <input inputMode="numeric" autoComplete="one-time-code" required pattern="[0-9]{6}" maxLength={6}
        disabled={busy} value={code} onChange={e => setCode(e.target.value.replace(/\D/g,""))} />
    </label>
    {error && <p role="alert">{error}</p>}
    <button type="submit" disabled={busy || code.length !== 6}>{busy ? "Verifying…" : label}</button>
  </form>;
}

export function VerifySignIn({ auth, challenge, cancel, security }) {
  return <main className="security-screen">
    <section className="security-card" aria-labelledby="verify-title">
      <strong>SPARK</strong>
      <h1 id="verify-title">Verify your sign-in</h1>
      {challenge.unavailable ? <>
        <p role="alert">We couldn’t check your sign-in. Check your connection and try again.</p>
        <button onClick={() => window.location.reload()}>Try again</button>
      </> : <>
        <p>Open your authenticator app and enter the current code for SPARK.</p>
        <CodeForm auth={auth} factors={challenge.factors} label="Continue" />
        {security && <LostAuthenticator security={security} cancel={cancel}/>}
      </>}
      <button className="secondary" onClick={cancel}>Sign out</button>
    </section>
  </main>;
}

// This is only a display preference. A different authenticator gets a new tip.
function backupTipSeen(factor, remember = false) {
  if (!factor?.id) return true;
  try {
    const key = "spark:backup-tip:v1:" + factor.id;
    if (remember) localStorage.setItem(key, "seen");
    return localStorage.getItem(key) === "seen";
  } catch { return false; }
}

function BackupTip({onAdd, onDismiss}) {
  return <aside className={"backup-tip" + (onDismiss ? " dashboard-backup-tip" : "")} aria-label="Backup authenticator">
    <div>
      <strong>Only one authenticator connected</strong>
      <p>Add a second phone or tablet so you can still sign in if you lose your main device.</p>
    </div>
    <div className="backup-tip-actions">
      <button type="button" aria-haspopup="dialog" onClick={onAdd}>Add a backup device</button>
      {onDismiss && <button type="button" className="secondary" onClick={onDismiss}>Not now</button>}
    </div>
  </aside>;
}

// Keep the dashboard usable if the optional status check fails. The server
// owns code availability, including changes made on another device.
export function RecoveryReminder({ check, security, auth, dismiss }) {
  const dialog = useRef(null);
  const [tip,setTip] = useState(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [codes, setCodes] = useState(null);

  useEffect(() => {
    let active = true;
    async function inspect() {
      try {
        const {count} = await security("history");
        if (!active) return;
        if (count === 0) setReady(true);
        else if (auth && count > 0 && check.factors.length === 1 &&
          /^#\/dashboard(?:\/overview)?\/?$/.test(window.location.hash) && !backupTipSeen(check.factors[0]))
          setTip("offer");
        else dismiss(null);
      } catch { if (active) dismiss(null); }
    }
    inspect();
    return () => { active = false; };
  }, [check, security, dismiss]);

  useEffect(() => {
    if (tip !== "offer") return;
    const leave = () => dismiss(null);
    window.addEventListener("hashchange",leave);
    return () => window.removeEventListener("hashchange",leave);
  },[tip,dismiss]);

  useLayoutEffect(() => {
    if (!ready) return;
    const element = dialog.current;
    // Let the first-visit tour or another active dialog finish first.
    let other;
    function open() {
      other = document.querySelector("dialog[open]");
      if (other) other.addEventListener("close", open, {once:true});
      else element.showModal();
    }
    open();
    return () => {
      other?.removeEventListener("close", open);
      if (element.open) element.close();
    };
  }, [ready]);

  async function generate() {
    setBusy(true);
    setError("");
    try {
      // A different device may have generated codes while the prompt was open.
      const {count} = await security("history");
      if (count !== 0) {
        dismiss(null);
        return;
      }
      const result = await security("issue");
      setCodes(result.codes);
    } catch {
      setError("We couldn’t confirm your codes. Check Two-factor authentication in your profile before trying again.");
    } finally { setBusy(false); }
  }

  function start() {
    // Supabase enforces a recent authenticator check on issuance. Reuse
    // the sign-in verification while it is fresh.
    if (Date.now() - check.verifiedAt > 4 * 60 * 1000) setConfirm(true);
    else generate();
  }

  if (tip === "setup") return <AccountSecurity auth={auth} security={security} startBackup close={()=>dismiss(null)}/>;
  if (tip === "offer") return <BackupTip
    onAdd={()=>{backupTipSeen(check.factors[0],true);setTip("setup");}}
    onDismiss={()=>{backupTipSeen(check.factors[0],true);dismiss(null);}}/>;
  if (!ready) return null;
  return createPortal(<dialog ref={dialog} className="security-card recovery-reminder"
    aria-labelledby="recovery-title" onCancel={event=>{event.preventDefault(); if (!busy) dismiss(null);}}>
    <strong>Account security</strong>
    {codes ? <BackupCodes titleId="recovery-title" codes={codes} onDone={()=>dismiss(null)}/> : <>
      <h2 id="recovery-title">Keep your account safe</h2>
      <p>If you lose your phone, a recovery code can help you get back into SPARK. Save your 10 codes somewhere safe, away from your phone. SPARK staff can’t reset your authenticator.</p>
      {error ? <p role="alert">{error}</p> : confirm ? <>
        <p>Enter a fresh code from your authenticator to continue.</p>
        <CodeForm auth={auth} factors={check.factors} label="Generate recovery codes" onVerified={generate} onBusy={setBusy}/>
      </> : <button disabled={busy} onClick={start}>{busy ? "Generating codes…" : "Generate recovery codes"}</button>}
      <button className="secondary" disabled={busy} onClick={()=>dismiss(null)}>Remind me later</button>
    </>}
  </dialog>, document.body);
}

export function ProfileSecurity({ auth, security, user }) {
  const [open, setOpen] = useState(null);
  const devices = user?.factors?.filter(f=>f.factor_type==="totp" && f.status==="verified");
  const needsBackup = devices?.length === 1;
  return <>
    <button type="button" className="profile-security" aria-haspopup="dialog" onClick={() => setOpen("manage")}>
      <svg className="profile-security-shield" width="40" height="40" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
        <path d="M12 2 3 6v6q0 6 9 10 9-4 9-10V6zM8 12l3 3 5-6"/>
      </svg>
      <span>
        <strong>Two-factor authentication</strong>
        <span>{devices?.length ? "Manage your authenticators and recovery codes." : "Set up or manage your authenticator app for sign-in."}</span>
      </span>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m9 6 6 6-6 6"/>
      </svg>
    </button>
    {needsBackup && !open && <BackupTip onAdd={()=>setOpen("backup")}/>}
    {open && <AccountSecurity auth={auth} security={security} startBackup={open==="backup"} close={() => setOpen(null)} />}
  </>;
}

export function AccountSecurity({ auth, close, security, startBackup = false }) {
  const dialog = useRef(null);
  const pending = useRef(null);
  const [devices, setDevices] = useState(null);
  const [setup, setSetup] = useState(null);
  const [remove, setRemove] = useState(null);
  const [busy, setBusy] = useState(false);
  const [openingBackup, setOpeningBackup] = useState(startBackup);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [codes,setCodes] = useState(null);
  const [activity,setActivity] = useState(null);
  const [replace,setReplace] = useState(false);
  const [offerBackup,setOfferBackup] = useState(false);
  const [finishing,setFinishing] = useState(false);
  const title = useRef(null);
  const backupSetup = setup && devices?.length === 1;
  const showingOffer = offerBackup && !codes && !setup;
  useLayoutEffect(() => {
    // The last button on the codes screen may be several screens down on a phone.
    if (dialog.current?.open) {
      dialog.current.scrollTop = 0;
      title.current?.focus({ preventScroll:true });
    }
  }, [codes, showingOffer, setup]);
  async function history() {
    if (security) {
      try { setActivity(await security("history")); }
      catch { setActivity(null); }
    }
  }
  async function issue(firstDevice = false) {
    setBusy(true);
    setError("");
    try {
      setCodes((await security("issue")).codes);
      setOfferBackup(firstDevice);
      setReplace(false);
      await history();
    } catch {
      setError("Couldn’t confirm your recovery codes. Generate a new set before relying on them.");
    } finally { setBusy(false); }
  }
  async function refresh() {
    const result = await auth.mfa.listFactors();
    if (result.error) throw result.error;
    setDevices(result.data.totp);
    await history();
    return result.data.totp;
  }
  useLayoutEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => { element.close(); };
  }, []);
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const current = await refresh();
        // The shortcut may be stale if a device changed in another tab.
        if (active && startBackup && current.length === 1) await enrol(current);
      } catch {
        if (active) setError("Couldn’t load your devices. Close this window and try again.");
      } finally { if (active) setOpeningBackup(false); }
    }
    load();
    return () => { active = false; };
  }, [auth,startBackup]);
  async function enrol(current) {
    setBusy(true);
    setStatus("");
    setError("");
    try {
      const name = "SPARK device " + [1,2,3].find(n => !current.some(d => d.friendly_name === "SPARK device " + n));
      const {data, error} = await auth.mfa.enroll({factorType:"totp", issuer:"SPARK", friendlyName:name});
      if (error) throw error;
      pending.current = data.id;
      setOfferBackup(false);
      setSetup(data);
    } catch (e) { setError(authMessage(e, "Couldn’t add a device. Try again.")); }
    finally { setBusy(false); }
  }
  async function dismiss() {
    if (busy) return;
    if (pending.current) {
      // Never unenrol an already verified device when closing the dialog.
      setBusy(true);
      try {
        const { data } = await auth.mfa.listFactors();
        if (data?.all.some(f => f.id === pending.current && f.status === "unverified"))
          await auth.mfa.unenroll({factorId:pending.current});
      } finally { close(); }
    } else {
      if (showingOffer) backupTipSeen(devices[0],true);
      close();
    }
  }
  async function finish() {
    pending.current = null;
    setFinishing(true);
    setBusy(true);
    setError("");
    try {
      if (remove) {
        const result = await auth.mfa.unenroll({factorId:remove.id});
        if (result.error) throw result.error;
        const session = await auth.refreshSession();
        if (session.error) throw session.error;
      }
      setSetup(null);
      setRemove(null);
      const first = !remove && !devices.length;
      const verified = await refresh();
      if (setup && !verified.some(device => device.id === setup.id)) throw new Error();
      if (first && security) await issue(verified.length === 1);
      setStatus(remove ? "Device removed." : backupSetup
        ? "Backup device added. Choose either authenticator when you sign in."
        : "Two-step verification is on.");
    } catch { setError("Reopen account security to check your devices before making another change."); }
    finally { setFinishing(false); setBusy(false); }
  }
  return createPortal(<dialog ref={dialog} className="security-card" aria-labelledby="security-title"
    onCancel={e => {e.preventDefault(); dismiss();}}>
    <strong>Account security</strong>
    <h2 id="security-title" tabIndex={-1} ref={title}>Two-factor authentication</h2>
    {error && <p role="alert">{error}</p>}
    {status && <p role="status">{status}</p>}
    {openingBackup ? <p role="status">Checking your devices…</p>
    : finishing ? <p role="status">Updating your devices…</p>
    : codes ? <BackupCodes codes={codes} onDone={()=>{setCodes(null); setStatus("");}}/> : showingOffer ? <>
      <section className="backup-offer">
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor"
          strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 37H9a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h19a4 4 0 0 1 4 4v3M15 32h3"/>
          <rect x="23" y="16" width="19" height="28" rx="4"/>
          <path d="m28 29 3 3 6-7M31 39h3"/>
        </svg>
        <h3>Add a backup authenticator</h3>
        <p>Set up a second phone or tablet so you can still sign in if you lose your main device.</p>
        <button disabled={busy} onClick={()=>enrol(devices)}>Add a backup device</button>
      </section>
      <p className="backup-later">You can also add one later in Profile → Two-factor authentication.</p>
    </> : replace ? <>
      <p>A new set replaces every previous recovery code. Confirm with your authenticator.</p>
      <CodeForm auth={auth} factors={devices} label="Generate codes" onVerified={()=>issue()} onBusy={setBusy}/>
    </> : setup ? <>
      {backupSetup ? <>
        <h3>Connect your backup device</h3>
        <p>On your second device, scan this QR code with your authenticator app or enter the setup key. Then type the six-digit code from that device below.</p>
      </> : <p>Scan this QR code with your authenticator app, or enter the setup key on the same phone. After verification, you can save recovery codes and add a backup device.</p>}
      <img src={setup.totp.qr_code} alt="SPARK authenticator setup QR code" />
      <details><summary>Enter a setup key instead</summary><code>{setup.totp.secret}</code></details>
      <CodeForm auth={auth} factors={[setup]} label={backupSetup ? "Verify backup device" : "Verify and enable"} onVerified={finish} onBusy={setBusy}/>
    </> : remove ? <>
      <p>Remove {remove.friendly_name || "this device"}? {devices.length === 1 && "This turns off two-step verification."} Removing a device invalidates your recovery codes. Confirm with a code from an active device.</p>
      <CodeForm auth={auth} factors={devices} label="Verify and remove" onVerified={finish} onBusy={setBusy}/>
    </> : devices ? <>
      <p>{devices.length ? "On. Use one of these devices when you sign in." : "Use a code from your authenticator app each time you sign in."}</p>
      {devices.map(device => <div key={device.id} className="security-device">
        {device.friendly_name || "Authenticator"}
        <button className="secondary" disabled={busy} onClick={() => {setRemove(device); setStatus("");}}>Remove</button>
      </div>)}
      {devices.length < 2 && <>
        <p>Keep a backup authenticator or save your recovery codes away from your phone. If you lose both, SPARK staff can’t restore access.</p>
        <button disabled={busy} onClick={()=>enrol(devices)}>{devices.length ? "Add a backup device" : "Set up authenticator"}</button>
      </>}
      {security && devices.length>0 && <section className="recovery-block">
        <strong>Recovery codes</strong>
        <p>{activity?.count ? "You have "+activity.count+" codes. Store them separately from your phone." : "Save a set of codes in case you lose your phone."}</p>
        <button className="secondary" disabled={busy} onClick={()=>{setReplace(true);setStatus("");}}>
          {activity?.count ? "Replace recovery codes" : "Generate recovery codes"}
        </button>
      </section>}
      {security && (activity ? <SecurityHistory events={activity.history}/> : <p>Security history unavailable.</p>)}
    </> : !error && <p role="status">Loading devices…</p>}
    {!(codes && offerBackup) && <button className="secondary" disabled={busy} onClick={dismiss}>
      {showingOffer ? "Finish for now" : setup || remove || replace ? "Cancel" : "Close"}
    </button>}
  </dialog>, document.body);
}
