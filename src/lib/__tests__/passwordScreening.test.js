import { createHash, webcrypto } from "node:crypto";
import { requireUncompromisedPassword } from "../passwordScreening";

const sample = "  Unîcode Check 7  ";
const hash = createHash("sha1").update(sample).digest("hex").toUpperCase();
const padding = Array.from({length: 800}, (_, i) => i.toString(16).padStart(35, "0") + ":0").join("\r\n");
const response = text => ({status: 200, text: async () => text});
const originalFetch = global.fetch;
const originalCrypto = Object.getOwnPropertyDescriptor(global, "crypto");

beforeAll(() => { Object.defineProperty(global, "crypto", { configurable: true, value: webcrypto }); });
afterAll(() => { Object.defineProperty(global, "crypto", originalCrypto); });

beforeEach(() => { global.fetch = jest.fn(); });
afterEach(() => {
  global.fetch = originalFetch;
  jest.useRealTimers();
});

test("uses a padded range for the exact UTF-8 input, without sending credentials or the suffix", async () => {
  fetch.mockResolvedValue(response(padding + "\r\n" + hash.slice(5) + ":0\r\n"));
  await expect(requireUncompromisedPassword(sample)).resolves.toBeUndefined();
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(fetch).toHaveBeenCalledWith("https://api.pwnedpasswords.com/range/" + hash.slice(0, 5), {
    headers: {"Add-Padding":"true"}, credentials:"omit", cache:"no-store",
    redirect:"error", referrerPolicy:"no-referrer", signal:expect.any(AbortSignal),
  });
  expect(JSON.stringify(fetch.mock.calls)).not.toContain(hash.slice(5));
  expect(JSON.stringify(fetch.mock.calls)).not.toContain(sample);
});

test("blocks a reported password even with a one-count match on the last line", async () => {
  fetch.mockResolvedValue(response(padding + "\n" + hash.slice(5).toLowerCase() + ":1"));
  await expect(requireUncompromisedPassword(sample)).rejects.toThrow(/appeared in a data breach/);
});

test.each([
  ["empty", response("")],
  ["partial", response("0".repeat(35) + ":14")],
  ["malformed", response(padding + "\ninvalid")],
  ["rate limit", {status:429}],
  ["server error", {status:503}],
])("asks for a retry on a %s response", async (_, result) => {
  fetch.mockResolvedValue(result);
  await expect(requireUncompromisedPassword(sample)).rejects.toThrow(/Please try again/);
});

test("aborts stalled response reads and never displays the request URL", async () => {
  jest.useFakeTimers();
  let started;
  const reading = new Promise(resolve => { started = resolve; });
  fetch.mockImplementation(async (url, {signal}) => ({
    status: 200,
    text: () => new Promise((_,reject) => {
      signal.addEventListener("abort", () => reject(new Error(url)));
      started();
    }),
  }));
  const check = requireUncompromisedPassword(sample);
  await reading;
  jest.advanceTimersByTime(8000);
  await expect(check).rejects.toThrow(/Please try again/);
  await expect(check).rejects.not.toThrow(/range\//);
});
