// Netlify Function: a restaurant's photo as it was uploaded (/photo/<restaurant>/<file>).
// It is fetched from our storage once and then kept a day for everybody, on all of Netlify's servers and
// through every new version of the site. The storage counts each byte it hands out, so it is asked as rarely
// as can be; the phone-size copies are made from this one, too (photoAt in index.html), and kept until
// the next version of the site. A photo that is deleted leaves both by photo-gone.mjs, which the page asks; a phone
// that has seen it may still show it for a day. Pictures only, and only from that one folder.
// (Not an edge function: only this kind can share its kept answer between all of Netlify's servers.)
import { createHash } from "node:crypto";
const STORE = "https://zqosmuwittjelbeggqdy.supabase.co/storage/v1/object/public/specials-photos/";
const PATH = /^[0-9a-f-]{36}\/[^/\\\x00-\x1f]{1,200}$/i; // older files have spaces in their names
const PICTURE = /^image\/(jpeg|png|webp|gif|avif|hei[cf])$/i; // no SVG: it could carry a program
const DAY = 86400;
const tagOf = (path) => "photo-" + createHash("sha256").update(path).digest("hex").slice(0, 32); // photo-gone.mjs throws one photo away by this name

const none = (status, keep, path) => new Response(null, { status, headers: {
  "cache-control": "public, max-age=0, must-revalidate",
  "netlify-vary": "query=none",
  "netlify-cdn-cache-control": keep ? `public, durable, max-age=${keep}` : "no-store",
  ...(path ? { "netlify-cache-tag": tagOf(path) } : {}),
} });

export default async (req) => {
  let path = "";
  try { path = decodeURIComponent(new URL(req.url).pathname.replace(/^\/photo\//, "")); } catch (_) { /* not an address */ }
  if (!PATH.test(path) || /\/\.+$/.test(path)) return none(404, DAY);
  const from = STORE + path.split("/").map(encodeURIComponent).join("/");
  // The storage has a kept copy of its own and hands a deleted photo out of it for up to a day. So first the question whether the photo is still there, past that copy (?n=); it costs no picture.
  const there = await fetch(`${from}?n=${Date.now()}`, { method: "HEAD", signal: AbortSignal.timeout(4000) }).catch(() => null);
  if (there && (there.status === 400 || there.status === 404)) return none(404, 300, path);
  let r;
  try { r = await fetch(from, { signal: AbortSignal.timeout(9000) }); } catch (_) { return none(504, 0); }
  const type = (r.headers.get("content-type") || "").split(";")[0].trim();
  if (!r.ok || !PICTURE.test(type)) {
    if (r.body) r.body.cancel().catch(() => {});
    return r.ok ? none(415, DAY, path) : r.status === 400 || r.status === 404 ? none(404, 300, path) : none(502, 0); // the storage says 400 for a file that isn't there
  }
  const size = r.headers.get("content-length");
  return new Response(r.body, { headers: {
    "content-type": type,
    ...(size ? { "content-length": size } : {}),
    "x-content-type-options": "nosniff",
    "content-security-policy": "default-src 'none'; sandbox",
    "cache-control": `public, max-age=${DAY}`,
    "netlify-vary": "query=none", // ?x=1 does not ask the storage again
    "netlify-cache-tag": tagOf(path),
    "cache-tag": tagOf(path), // for the small copies, which are made from this answer
    "netlify-cache-id": "restaurant-photos", // a new version of the site doesn't throw it away
    "netlify-cdn-cache-control": `public, durable, max-age=${DAY}`,
  } });
};

export const config = { path: "/photo/*", method: "GET" };
