// What reading may cost. The AI is paid with the same Netlify credits that keep the whole site up, and Netlify has no limit for it.
// So every question first books the most it can cost, and what it really cost takes that place afterwards. No booking, no question.
import { getStore } from "./blobs.mjs";

export const A_DAY = 40, A_MONTH = 100; // credits; a restaurant takes about half of one
const PER_DOLLAR = 180, IN = 0.1 / 1e6, OUT = 0.5 / 1e6; // dollars for one token, the same for both models
export const credits = (tokensIn, tokensOut) => (tokensIn * IN + tokensOut * OUT) * PER_DOLLAR;

const store = () => getStore({ name: "read-site", consistency: "strong" });
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
let line = Promise.resolve(); // one after the other within this function; others are noticed by the store
const next = (job) => { const run = line.then(job); line = run.catch(() => {}); return run; };

// Reads the month, lets `make` change it, writes it back. If somebody was quicker, once more from the start.
async function change(day, make) {
  const key = `credits/${day.slice(0, 7)}`;
  for (let i = 0; i < 8; i++) {
    const was = await store().getWithMetadata(key, { type: "json" });
    const month = was ? was.data : { all: 0, days: {} };
    if (!month || typeof month.all !== "number" || !month.days) throw new Error("the count can't be read");
    if (make(month) === false) return false;
    const { modified } = await store().setJSON(key, month, was ? { onlyIfMatch: was.etag } : { onlyIfNew: true });
    if (modified) return true;
    await new Promise((ok) => setTimeout(ok, 50 + Math.random() * 150));
  }
  throw new Error("the count can't be written");
}
const add = (month, day, n) => { month.all = Math.max(0, month.all + n); month.days[day] = Math.max(0, (month.days[day] || 0) + n); };

export async function book(most) {
  const day = today();
  let full = "";
  const ok = await next(() => change(day, (month) => {
    if (month.all + most > A_MONTH) full = "month";
    else if ((month.days[day] || 0) + most > A_DAY) full = "day";
    if (full) return false;
    add(month, day, most);
  }));
  if (!ok) throw Object.assign(new Error(`the ${full} is full`), { full });
  return (cost) => next(() => change(day, (month) => add(month, day, cost - most))).catch((e) => console.warn("read-site:", e.message)); // then the most stays booked
}

export const notes = { read: (key) => store().get(key, { type: "json" }), write: (key, value) => store().setJSON(key, value) };
