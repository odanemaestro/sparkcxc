// Only the public site key belongs in the browser. Supabase validates tokens.
let loading;
function loadWidget() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!loading) loading = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const timeout = setTimeout(fail, 15000);
    function fail() {
      clearTimeout(timeout);
      script.remove();
      loading = null;
      reject(new Error("Couldn’t load the security check. Check your connection and try again."));
    }
    script.async = true;
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.onerror = fail;
    script.onload = () => {
      clearTimeout(timeout);
      if (!window.turnstile) return fail();
      resolve(window.turnstile);
    };
    document.head.append(script);
  });
  return loading;
}

export async function captchaOptions() {
  const sitekey = process.env.REACT_APP_TURNSTILE_SITE_KEY?.trim();
  if (!sitekey) return {};
  const widget = await loadWidget();
  const dialog = document.createElement("dialog");
  dialog.className = "security-card";
  dialog.setAttribute("aria-label", "Security check");
  const container = document.createElement("div");
  const cancel = document.createElement("button");
  cancel.type = "button";
  cancel.textContent = "Cancel";
  dialog.append(container, cancel);
  document.body.append(dialog);
  let id, timeout;
  try {
    dialog.showModal();
    const captchaToken = await new Promise((resolve, reject) => {
      const fail = () => reject(new Error("Security check incomplete. Please try again."));
      timeout = setTimeout(fail, 120000);
      cancel.onclick = fail;
      dialog.oncancel = fail;
      id = widget.render(container, {
        sitekey, size:"compact", callback:resolve, retry:"never",
        "error-callback":fail, "expired-callback":fail, "timeout-callback":fail,
      });
    });
    if (!captchaToken) throw new Error("Please repeat the security check.");
    return { captchaToken };
  } finally {
    clearTimeout(timeout);
    dialog.remove();
    if (id != null) widget.remove(id);
  }
}
