// Netlify Function: photos that were deleted leave the copies we keep, too (POST /photo-gone, the body is a list:
// ["<restaurant>/<file>", ...]). photo.mjs keeps an original a day, and the phone-size copies made from it stay
// until the next version of the site; this throws both away at once.
// Anybody may ask: it looks whether the storage still has each photo, and only the ones it hasn't are thrown away.
// (If that folder in the storage is ever made private, it answers "not there" for every photo: then this has to go first.)
// By hand, once a photo is deleted in the storage: curl -X POST https://www.docktalk.chat/photo-gone -d '["<restaurant>/<file>"]'
import { createHash } from "node:crypto";
const STORE = "https://zqosmuwittjelbeggqdy.supabase.co/storage/v1/object/public/specials-photos/";
const PATH = /^[0-9a-f-]{36}\/[^/\\\x00-\x1f]{1,200}$/i; // as in photo.mjs
const tagOf = (path) => "photo-" + createHash("sha256").update(path).digest("hex").slice(0, 32); // as in photo.mjs
const say = (status, word) => new Response(word, { status, headers: { "cache-control": "no-store", "content-type": "text/plain" } });
const MOST = 100; // photos in one ask

// Gone means the storage says so itself, not a copy on the way (that is what the ?n= is for). No answer: not gone.
async function gone(path) {
  try {
    const r = await fetch(STORE + path.split("/").map(encodeURIComponent).join("/") + "?n=" + Date.now(), { method: "HEAD", signal: AbortSignal.timeout(5000) });
    return r.status === 400 || r.status === 404;
  } catch (_) { return false; }
}

export default async (req, context) => {
  let list;
  try { const body = await req.text(); list = body.length < 60000 ? JSON.parse(body) : null; } catch (_) { /* not a list */ }
  if (!Array.isArray(list)) return say(400, "a list, please");
  const paths = [...new Set(list)].filter((p) => typeof p === "string" && PATH.test(p) && !/\/\.+$/.test(p)).slice(0, MOST), tags = [];
  for (let i = 0; i < paths.length; i += 20) {
    const some = paths.slice(i, i + 20), are = await Promise.all(some.map(gone));
    some.forEach((p, k) => { if (are[k]) tags.push(tagOf(p)); });
  }
  if (!tags.length) return say(200, "0 gone");
  tags.push("opening"); // the kept answer that says which photos stand first may name it: it is asked for anew
  const token = process.env.NETLIFY_PURGE_API_TOKEN, site = context?.site?.id || process.env.SITE_ID; // Netlify's own, for this site alone
  if (!token || !site) return say(503, "not now");
  const alias = /^(deploy-preview-\d+)--/.exec(new URL(req.url).host)?.[1]; // on a preview only the preview's own copies
  const r = await fetch("https://api.netlify.com/api/v1/purge", {
    method: "POST", signal: AbortSignal.timeout(9000),
    headers: { "content-type": "application/json; charset=utf8", authorization: `Bearer ${token}` },
    body: JSON.stringify({ site_id: site, cache_tags: tags, deploy_alias: alias }),
  }).catch(() => null);
  return r && r.ok ? say(200, `${tags.length - 1} gone`) : say(503, "not now");
};

// One address may ask 30 times a minute; an account with 1,500 photos asks 15 times.
export const config = { path: "/photo-gone", method: "POST", rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ["ip", "domain"] } };
