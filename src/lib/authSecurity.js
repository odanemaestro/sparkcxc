export function validatePassword(value) {
  if (Array.from(value).length < 12) return "Password must be at least 12 characters.";
  if (!/[a-z]/.test(value) || !/[A-Z]/.test(value) || !/\d/.test(value) || !/[!-/:-@[-\x60{-~]/.test(value))
    return "Include uppercase and lowercase letters, a number and a symbol such as ! or #.";
  if (new Blob([value]).size > 72) return "Use a shorter password. The limit is 72 bytes, and some characters use more than one.";
  return null;
}

export function authMessage(error, fallback) {
  if (error?.status === 429 || /rate_limit|over_email_send_rate_limit/.test(error?.code))
    return "Too many requests. Wait a few minutes before trying again.";
  if (error?.code === "captcha_failed") return "The security check expired. Please try again.";
  return error?.message || fallback;
}

// UX backoff only. Supabase enforces its own limits across clients.
// Only counters and timestamps are kept. No email, code or password is stored.
export function checkCooldown(action) {
  const seconds = Math.ceil((readLimit(action).until - Date.now()) / 1000);
  if (seconds > 0) throw new Error("Please wait " + seconds + " seconds before trying again.");
}

function readLimit(action) {
  try { return JSON.parse(sessionStorage.getItem("spark:limit:" + action)) || {}; }
  catch { return {}; }
}

export function recordAttempt(action, error) {
  const now = Date.now();
  const previous = readLimit(action);
  const count = previous.last > now - 300000 ? previous.count + 1 : 1;
  const delay = error?.status === 429 ? 60 : action === "email" ? (error ? 0 : 60)
    : error && count >= 3 ? Math.min(60, 5 * 2 ** (count - 3)) : 0;
  try {
    const key = "spark:limit:" + action;
    if (!error && action !== "email") sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, JSON.stringify({count, last:now, until:now + delay * 1000}));
  } catch { /* Browser storage can be disabled. */ }
}

// Supabase emits INITIAL_SESSION on subscription. Resolve each session once,
// outside the SDK auth lock. Ignore any work superseded by sign-out or refresh.
export function observeSession(auth, accept, challenge, afterMfaSignIn) {
  let revision = 0;
  let pendingRecovery;
  let signInChallenge;
  let timer;
  const { data } = auth.onAuthStateChange((event, session) => {
    const current = ++revision;
    clearTimeout(timer);
    if (!session || pendingRecovery !== session.user.id) pendingRecovery = null;
    if (!session || signInChallenge?.userId !== session.user.id) signInChallenge = null;
    if (event === "PASSWORD_RECOVERY") pendingRecovery = session?.user.id;
    if (!session || !session.user.email_confirmed_at) {
      challenge(null);
      accept(event, session);
      return;
    }
    timer = setTimeout(async () => {
      try {
        // Passing the token makes the SDK consult Auth for current factors.
        const result = await auth.mfa.getAuthenticatorAssuranceLevel(session.access_token);
        if (current !== revision) return;
        if (result.error || !result.data?.currentLevel) throw new Error();
        if (result.data.nextLevel === "aal2" && result.data.currentLevel !== "aal2") {
          const factors = await auth.mfa.listFactors();
          if (current !== revision) return;
          if (factors.error || !factors.data?.totp?.length) throw new Error();
          signInChallenge = { userId: session.user.id, factors: factors.data.totp };
          challenge(signInChallenge);
          return;
        }
        // Enrolment and device management also fire verification events.
        // Only offer backup codes after completing an actual sign-in gate.
        if (signInChallenge && !pendingRecovery && result.data.currentLevel === "aal2" && result.data.nextLevel === "aal2")
          afterMfaSignIn?.({ ...signInChallenge, verifiedAt: Date.now() });
        signInChallenge = null;
      } catch {
        if (current === revision) challenge({ userId: session.user.id, unavailable:true });
        return;
      }
      challenge(null);
      accept(pendingRecovery ? "PASSWORD_RECOVERY" : event, session);
      pendingRecovery = null;
    }, 0);
  });
  return () => { ++revision; clearTimeout(timer); data.subscription.unsubscribe(); };
}
