// Carry the first visit through email verification, even in another browser.
export const NEW_ACCOUNT_TOUR = { spark_tour_v1: "pending" };
const memory = new Map();
const key = id => "spark:tour:v1:" + id;

function readLocal(id) {
  if (memory.get(id) === "seen") return "seen";
  try { return localStorage.getItem(key(id)) || memory.get(id); }
  catch { return memory.get(id); }
}

function writeLocal(id, state) {
  memory.set(id, state);
  try { localStorage.setItem(key(id), state); } catch { /* Session-only fallback. */ }
}

// Called after explicit, verified sign-in or Google account setup. A restored
// session, tab refocus or token refresh should never start a tour on its own.
export function queueSignInTour(user) {
  if (user?.id && !user.is_anonymous && user.user_metadata?.spark_tour_v1 !== "seen" && readLocal(user.id) !== "seen") {
    writeLocal(user.id, "pending");
  }
}

export function shouldOfferTour(user) {
  if (!user?.id || user.is_anonymous) return false;
  const remote = user.user_metadata?.spark_tour_v1;
  const local = readLocal(user.id);
  return remote !== "seen" && local !== "seen" && (remote === "pending" || local === "pending");
}

const syncing = new Set();
export async function rememberTour(user, auth) {
  if (!user?.id || !shouldOfferTour(user)) return;
  writeLocal(user.id, "seen");
  await syncTourPreference(user, auth);
}

export async function syncTourPreference(user, auth) {
  const id = user?.id;
  if (!id || !auth || readLocal(id) !== "seen" || user.user_metadata?.spark_tour_v1 === "seen" || syncing.has(id)) return;
  syncing.add(id);
  try {
    const { data } = await auth.getSession();
    if (data?.session?.user?.id !== id || data.session.user.user_metadata?.spark_tour_v1 === "seen") return;
    await auth.updateUser({ data: { spark_tour_v1: "seen" } });
  } catch {
    // Keep the local dismissal. The next dashboard visit retries the account sync.
  } finally {
    syncing.delete(id);
  }
}
