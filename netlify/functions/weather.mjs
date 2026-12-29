// Netlify Function: the weather over the South Fork, for the map (/weather).
// Asked once the list stands with the map's card open, then kept ten minutes for everyone, whatever is added to the address. Nothing about the visitor is passed on.
// The National Weather Service is free and needs no key: what the airfield in Westhampton sees now, and the hourly
// forecast for Hampton Bays. No answer from there gives an empty one, and the map stands under a clear sky.
// (Not an edge function: only this kind can share its kept answer between all of Netlify's servers.)
const ASK = {
  now: "https://api.weather.gov/stations/KFOK/observations/latest",
  hours: "https://api.weather.gov/gridpoints/OKX/83,57/forecast/hourly",
};
const get = async (url) => {
  try {
    const r = await fetch(url, { headers: { accept: "application/geo+json", "user-agent": "docktalk.chat" }, signal: AbortSignal.timeout(6000) });
    return r.ok ? (await r.json()).properties : null;
  } catch (_) { return null; }
};

export default async () => {
  const [now, plan] = await Promise.all([get(ASK.now), get(ASK.hours)]);
  const body = {
    now: now && now.textDescription ? { text: now.textDescription, at: now.timestamp, wind: ((now.windSpeed && now.windSpeed.value) || 0) * 0.621, temp: now.temperature && Number.isFinite(now.temperature.value) ? Math.round(now.temperature.value * 1.8 + 32) : null } : null,
    hours: ((plan && plan.periods) || []).slice(0, 48).map((p) => ({ at: p.startTime, text: p.shortForecast, wind: Math.max(...(String(p.windSpeed).match(/\d+/g) || [6])), temp: p.temperature })),
  };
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
