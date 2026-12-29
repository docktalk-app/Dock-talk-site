// Netlify Function: the weather over the South Fork, for the map (/weather).
// Asked once the list stands with the map's card open, then kept ten minutes for everyone, whatever is added to the address. Nothing about the visitor is passed on.
// The National Weather Service is free and needs no key: what the airfield in Westhampton saw in the last
// three days up to now, and the hourly forecast for Hampton Bays. The days before only tell whether snow still lies. No answer from there gives an empty one, and the map stands under a clear sky.
// (Not an edge function: only this kind can share its kept answer between all of Netlify's servers.)
const ASK = {
  seen: "https://api.weather.gov/stations/KFOK/observations?limit=320", // newest first, about three days
  now: "https://api.weather.gov/stations/KFOK/observations/latest", // only if the list doesn't come
  hours: "https://api.weather.gov/gridpoints/OKX/83,57/forecast/hourly",
};
const get = async (url, wait = 6000) => {
  try {
    const r = await fetch(url, { headers: { accept: "application/geo+json", "user-agent": "docktalk.chat" }, signal: AbortSignal.timeout(wait) });
    if (!r.ok) return null;
    const all = await r.json();
    return all.features ? all.features.map((f) => f.properties) : all.properties;
  } catch (_) { return null; }
};

const warm = (q) => q.temperature && Number.isFinite(q.temperature.value) ? Math.round(q.temperature.value * 1.8 + 32) : null;
const SNOW = /snow|flurr|sleet|wintry|blizzard/i;
// One line for each hour since the first snow of these days: what was said most often, and how warm it was. No snow, no lines.
function past(seen) {
  const hours = new Map();
  for (const q of seen) {
    const at = Math.floor(Date.parse(q.timestamp) / 36e5) * 36e5;
    if (!hours.has(at)) hours.set(at, { said: {}, warm: [] });
    const h = hours.get(at);
    if (q.textDescription) h.said[q.textDescription] = (h.said[q.textDescription] || 0) + 1;
    if (warm(q) !== null) h.warm.push(warm(q));
  }
  const list = [...hours].sort((a, b) => a[0] - b[0]).map(([at, h]) => ({
    at: new Date(at).toISOString(),
    text: (Object.entries(h.said).sort((a, b) => b[1] - a[1])[0] || [""])[0],
    temp: h.warm.length ? Math.round(h.warm.reduce((a, b) => a + b) / h.warm.length) : null,
  }));
  const from = list.findIndex((h) => SNOW.test(h.text));
  return from < 0 ? [] : list.slice(from);
}

export default async () => {
  const [list, plan] = await Promise.all([get(ASK.seen, 4000), get(ASK.hours)]);
  const seen = Array.isArray(list) ? list : [];
  const now = seen.find((q) => q.textDescription) || await get(ASK.now);
  const body = {
    now: now && now.textDescription ? { text: now.textDescription, at: now.timestamp, wind: ((now.windSpeed && now.windSpeed.value) || 0) * 0.621, temp: warm(now) } : null,
    hours: ((plan && plan.periods) || []).slice(0, 48).map((p) => ({ at: p.startTime, text: p.shortForecast, wind: Math.max(...(String(p.windSpeed).match(/\d+/g) || [6])), temp: p.temperature })),
  };
  const before = past(seen);
  if (before.length) body.past = before;
  const keep = body.now || body.hours.length ? 600 : 60;
  return new Response(JSON.stringify(body), { headers: {
    "content-type": "application/json",
    "access-control-allow-origin": "*", // public weather, nothing about anybody: the iPhone app asks from an address of its own
    "cache-control": "public, max-age=0, must-revalidate",
    "netlify-vary": "query=none", // one kept answer: ?x=1 does not ask the Weather Service again
    "netlify-cdn-cache-control": `public, durable, max-age=${keep}, stale-while-revalidate=${keep}`,
  } });
};

export const config = { path: "/weather", method: "GET" };
