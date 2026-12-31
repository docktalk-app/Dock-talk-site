// Netlify Function: which photos stand first on the opening page (/opening), so that they are on their way before the page is read to its end.
// The same public answers the page asks the database for itself, only with fewer fields. Whoever comes gets the kept answer at once; if it is older than
// ten minutes, it is asked for anew behind them, so the database hears of it six times an hour at most, however many come. It may be a day old for the first
// visitor of a morning: the page takes nothing but photos from it (introPhotos in index.html), and every name, price and hour from the database itself.
// (Not an edge function: only this kind can share its kept answer between all of Netlify's servers.)
const DATA = "https://zqosmuwittjelbeggqdy.supabase.co/rest/v1/";
const KEY = "sb_publishable_1FAmfdbXyyYgJjBXoO1RIw_YDIvzGSb"; // public key, same one the page uses
const ASK = [
  "recurring_deals?select=restaurant_id,text,days,start_time,end_time,all_day,start_open,end_close,enabled,confirmed_at,restaurants!inner(hours_json)&restaurants.status=eq.approved&restaurants.region=eq.us&order=id.asc",
  "restaurants?select=id,photos,off_season&status=eq.approved&region=eq.us",
  "specials?select=restaurant_id,text,start_time,until_time,created_at,restaurants!inner(id)&restaurants.status=eq.approved&restaurants.region=eq.us&order=created_at.desc",
];

export default async () => {
  let all = null;
  try {
    all = await Promise.all(ASK.map(async (q) => {
      const r = await fetch(DATA + q, { headers: { apikey: KEY }, signal: AbortSignal.timeout(6000) });
      if (!r.ok) throw new Error(String(r.status));
      return r.json();
    }));
  } catch (_) { /* no answer: the page does without */ }
  return new Response(all && JSON.stringify(all), { status: all ? 200 : 503, headers: {
    "content-type": "application/json",
    "access-control-allow-origin": "*", // public, nothing about anybody: the iPhone app asks from an address of its own
    "cache-control": "public, max-age=0, must-revalidate",
    "netlify-vary": "query=none", // ?x=1 does not ask the database again
    "netlify-cache-tag": "opening", // a deleted photo takes this answer with it (photo-gone.mjs)
    "netlify-cdn-cache-control": all ? "public, durable, max-age=600, stale-while-revalidate=86400" : "public, durable, max-age=60",
  } });
};

export const config = { path: "/opening", method: "GET" };
