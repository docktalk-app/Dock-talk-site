// Netlify Function: reads a restaurant's own website for the admin page (/read-site), so that nobody has to type its hours and menu.
// Only an admin who is logged in can start it: the database is asked, with the caller's own login. It writes nothing into the database;
// what it read is shown, and the admin saves it. No guest's or owner's data goes to the AI, only the restaurant's public pages.
import { readSite } from "./read.mjs";
import { prove } from "./model.mjs";

const SUPABASE_URL = "https://zqosmuwittjelbeggqdy.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_1FAmfdbXyyYgJjBXoO1RIw_YDIvzGSb"; // public key, same one the app uses
const TIME = 52000; // Netlify ends a function after 60 seconds

const answer = (status, body) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

async function isAdmin(login) {
  if (!/^Bearer [\w-]+\.[\w-]+\.[\w-]+$/.test(login || "")) return false;
  const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/is_admin`, { method: "POST", headers: { apikey: SUPABASE_ANON_KEY, authorization: login, "content-type": "application/json" }, body: "{}", signal: AbortSignal.timeout(8000) });
  if (r.status === 401 || r.status === 403) return false;
  if (!r.ok) throw new Error(`the database answers ${r.status}`);
  return (await r.json()) === true;
}

export default async (request) => {
  const until = Date.now() + TIME;
  if (request.method !== "POST") return answer(405, { say: "Nothing to see here." });
  try {
    if (!await isAdmin(request.headers.get("authorization"))) return answer(403, { say: "Please log in again, as an admin." });
    const body = await request.json().catch(() => ({}));
    let url;
    try { url = new URL(String(body.url).slice(0, 500)); } catch (_) { return answer(400, { say: "Please type their web address, like theirplace.com." }); }
    const proof = await prove();
    if (!proof.ok) {
      const seen = Object.values(proof.seen), why = !seen.some((m) => m.there) ? "the AI isn’t there" : !seen.some((m) => m.form) ? "the AI’s answers can’t be used" : "the AI doesn’t see pictures";
      return answer(503, { say: `Reading websites isn’t switched on yet: ${why}.`, seen: seen.map(({ there, form, picture }) => ({ there: !!there, form: !!form, picture: !!picture })) }); // the AI's own words stay in the log
    }
    const day = new Date().toLocaleDateString("en-US", { timeZone: "America/New_York", weekday: "long", year: "numeric", month: "long", day: "numeric" });
    return answer(200, await readSite(url.href, day, until));
  } catch (e) {
    console.warn("read-site:", e.message);
    if (e.say) return answer(422, { say: e.say });
    if (e.full) return answer(429, { say: e.full === "day" ? "That’s enough websites for today. It goes on tomorrow." : "This month’s share for reading websites is used up." });
    const theirs = e.closed || /^answers \d|too big|round in circles|ENOTFOUND|ECONN|EAI_AGAIN|certificate/i.test(`${e.message} ${e.code || ""}`);
    return answer(502, { say: theirs ? "That page couldn’t be opened. Is the address right?" : "That didn’t work just now. Please try again." });
  }
};

export const config = { path: "/read-site", rateLimit: { windowLimit: 20, windowSize: 60, aggregateBy: ["ip", "domain"] } };
