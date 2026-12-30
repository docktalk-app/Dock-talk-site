// Netlify Function: a photo that was deleted leaves the copies we keep, too (POST /photo-gone/<restaurant>/<file>).
// Anybody may ask. It only looks whether the storage still has that photo, and only if it hasn't, the copies of
// this one photo are thrown away. A photo that is still there stays kept.
import { createHash } from "node:crypto";
const STORE = "https://zqosmuwittjelbeggqdy.supabase.co/storage/v1/object/public/specials-photos/";
const PATH = /^[0-9a-f-]{36}\/[^/\\\x00-\x1f]{1,200}$/i;
const tagOf = (path) => "photo-" + createHash("sha256").update(path).digest("hex").slice(0, 32); // as in photo.mjs
const say = (status, word) => new Response(word, { status, headers: { "cache-control": "no-store", "content-type": "text/plain" } });

export default async (req, context) => {
  let path = "";
  try { path = decodeURIComponent(new URL(req.url).pathname.replace(/^\/photo-gone\//, "")); } catch (_) { /* not an address */ }
  if (!PATH.test(path) || /\/\.+$/.test(path)) return say(404, "no photo");
  const TRY = process.env.CONTEXT === "deploy-preview" || /^deploy-preview/.test(new URL(req.url).host);
  if (!TRY) {
    const r = await fetch(STORE + path.split("/").map(encodeURIComponent).join("/"), { method: "HEAD", signal: AbortSignal.timeout(9000) });
    if (r.status !== 400 && r.status !== 404) return say(409, "still there");
  }
  const token = process.env.NETLIFY_PURGE_API_TOKEN, site = context?.site?.id || process.env.SITE_ID;
  if (!token || !site) return say(501, `cannot: ${!!token} ${!!site}`);
  const alias = /^(deploy-preview-\d+)--/.exec(new URL(req.url).host)?.[1];
  const p = await fetch("https://api.netlify.com/api/v1/purge", { method: "POST", headers: { "content-type": "application/json; charset=utf8", authorization: `Bearer ${token}` }, body: JSON.stringify({ site_id: site, cache_tags: [tagOf(path)], deploy_alias: alias }) });
  return say(p.ok ? 200 : 502, p.ok ? "gone" : "not now " + p.status);
};

export const config = { path: "/photo-gone/*", method: "POST" };
