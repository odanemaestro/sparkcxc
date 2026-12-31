// HIBP range protocol: https://haveibeenpwned.com/API/v3#PwnedPasswords
// SHA-1 is only the lookup format here. Supabase Auth still handles storage.
const unavailable = "We couldn’t check this password for data breaches. Please try again in a moment.";
const leaked = "This password has appeared in a data breach. Choose a different password you haven’t used before.";

async function appearsInBreaches(password) {
  const bytes = new TextEncoder().encode(password);
  const digest = await globalThis.crypto.subtle.digest("SHA-1", bytes);
  const hex = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("").toUpperCase();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch("https://api.pwnedpasswords.com/range/" + hex.slice(0, 5), {
      headers: { "Add-Padding": "true" },
      cache: "no-store",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      redirect: "error",
      signal: controller.signal,
    });
    if (response.status !== 200) throw new Error(unavailable);

    const suffix = hex.slice(5);
    const rows = (await response.text()).trimEnd().split(/\r?\n/);
    // Padded ranges have at least 800 records. Never accept a partial or
    // malformed lookup as evidence that the password was absent.
    for (const row of rows) {
      if (!/^[0-9a-f]{35}:\d+$/i.test(row)) throw new Error(unavailable);
      // Zero-count entries are random padding, not breach reports.
      if (row.slice(0, 35).toUpperCase() === suffix && Number(row.slice(36)) > 0) return true;
    }
    if (rows.length < 800) throw new Error(unavailable);
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

// Only call on submission of a new password, never during typing or login.
export async function requireUncompromisedPassword(password) {
  if (!password) throw new Error("Enter a new password.");
  let found;
  try {
    found = await appearsInBreaches(password);
  } catch {
    // Don't surface network error details that could include the range URL.
    throw new Error(unavailable);
  }
  if (found) throw new Error(leaked);
}
