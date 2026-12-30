// Opens the pages of a restaurant's own website and turns them into plain words, links and pictures.
// The address is typed by an admin, but where it leads is up to strangers. So only public addresses on the usual ports are opened,
// at every step of a detour, and the connection goes to the very address that was checked.
import dns from "node:dns";
import http from "node:http";
import https from "node:https";
import net from "node:net";
import zlib from "node:zlib";

const AGENT = "Mozilla/5.0 (compatible; docktalk; +https://docktalk.chat)";
const MB = 1024 * 1024;
const WAIT = 12000;

const blocked = new net.BlockList();
for (const [from, bits] of [["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16], ["172.16.0.0", 12], ["192.0.0.0", 24], ["192.0.2.0", 24],
  ["192.88.99.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15], ["198.51.100.0", 24], ["203.0.113.0", 24], ["224.0.0.0", 3]]) blocked.addSubnet(from, bits, "ipv4");
const open6 = new net.BlockList(); // of the newer addresses only the public range, without the parts that carry an older address inside
open6.addSubnet("2000::", 3, "ipv6");
const inner6 = new net.BlockList();
for (const [from, bits] of [["2001::", 23], ["2001:db8::", 32], ["2002::", 16], ["3fff::", 20]]) inner6.addSubnet(from, bits, "ipv6");
export const isPublic = (ip) => net.isIPv4(ip) ? !blocked.check(ip, "ipv4") : net.isIPv6(ip) && open6.check(ip, "ipv6") && !inner6.check(ip, "ipv6");

const no = (why) => Object.assign(new Error(why), { closed: true });
const lookup = (host, options, done) => dns.lookup(host, { ...options, all: true }, (error, list) => {
  if (error) return done(error);
  if (!list.length || !list.every((a) => isPublic(a.address))) return done(no("not a public address"));
  if (options.all) return done(null, list);
  done(null, list[0].address, list[0].family);
});

function once(url, max, signal) {
  return new Promise((ok, fail) => {
    const host = url.hostname.replace(/^\[|\]$/g, "");
    if (!/^https?:$/.test(url.protocol) || url.port || url.username || url.password) return fail(no("not a web address"));
    if (net.isIP(host) && !isPublic(host)) return fail(no("not a public address"));
    const ask = (url.protocol === "https:" ? https : http).request(url, { lookup, agent: false, signal, headers: { "user-agent": AGENT, accept: "text/html,application/pdf,image/*;q=0.8", "accept-encoding": "gzip, br" } }, (res) => {
      const { statusCode: status, headers } = res;
      if (status >= 300 && status < 400 && headers.location) { res.destroy(); return ok({ to: headers.location }); }
      if (status !== 200) { res.destroy(); return fail(new Error(`answers ${status}`)); }
      const packed = { gzip: zlib.createGunzip, br: zlib.createBrotliDecompress }[headers["content-encoding"]];
      const body = packed ? res.pipe(packed()) : res;
      const parts = [];
      let size = 0;
      const stop = (e) => { res.destroy(); fail(e); };
      res.on("error", stop);
      body.on("error", stop);
      body.on("data", (part) => { size += part.length; if (size > max) stop(new Error("too big")); else parts.push(part); });
      body.on("end", () => ok({ type: String(headers["content-type"] || "").split(";")[0].trim().toLowerCase(), body: Buffer.concat(parts) }));
    });
    ask.on("error", fail);
    ask.end();
  });
}

export async function get(address, { max = 3 * MB, until = Infinity } = {}) {
  let url = new URL(address);
  const signal = AbortSignal.timeout(Math.max(1, Math.min(WAIT, until - Date.now())));
  for (let hops = 0; hops < 6; hops++) {
    const got = await once(url, max, signal);
    if (!got.to) return { url: url.href, ...got };
    url = new URL(got.to, url);
  }
  throw new Error("goes round in circles");
}
export const twice = async (address, options) => {
  try { return await get(address, options); } catch (e) { if (e.closed) throw e; await new Promise((ok) => setTimeout(ok, 1000)); return get(address, options); }
};

const NAMES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", ndash: "–", mdash: "—", eacute: "é", ntilde: "ñ", aacute: "á", iacute: "í", oacute: "ó", uacute: "ú",
  egrave: "è", agrave: "à", ecirc: "ê", ccedil: "ç", ouml: "ö", uuml: "ü", hellip: "…", frac12: "½", deg: "°", prime: "′", bull: "•" };
const sign = (n) => n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : "";
const plain = (s) => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => sign(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => sign(+d)).replace(/&(\w+);/g, (m, n) => NAMES[n] ?? m);

// Takes out what stands between two marks, in one go through the page: a page built to be slow, with thousands of tags that never close, costs no more than another.
function without(html, open, close) {
  let out = "", at = 0;
  for (const m of html.matchAll(open)) {
    if (m.index < at) continue;
    close.lastIndex = m.index + m[0].length;
    const end = close.exec(html);
    out += html.slice(at, m.index) + " ";
    if (!end) return out + html.slice(m.index + m[0].length);
    at = close.lastIndex;
  }
  return out + html.slice(at);
}
const HIDDEN = ["script", "style", "svg", "noscript", "template"];

// The words a guest sees, one line for each piece. Email addresses are taken out: nobody needs them here.
export function words(html) {
  let rest = without(html, /<!--/g, /-->/g);
  for (const tag of HIDDEN) rest = without(rest, new RegExp(`<${tag}\\b`, "gi"), new RegExp(`</${tag}\\s*>`, "gi"));
  return plain(rest.replace(/<(br|\/p|\/div|\/li|\/h\d|\/tr|\/td|\/span|\/section|\/a)\b[^<>]*>/gi, "\n").replace(/<[^<>]+>/g, " "))
    .split("\n").map((l) => l.slice(0, 4000).replace(/\s+/g, " ").trim().slice(0, 2000)).filter(Boolean).filter((l, i, all) => l !== all[i - 1]).join("\n").slice(0, 200000)
    .replace(/[\w.+-]{1,64}@[\w-]{1,63}(\.[\w-]{1,63})+/g, "[email]");
}

export const isPicture = (url) => /\.(png|jpe?g|webp)(\?|$)/i.test(url);
export const isPdf = (url) => /\.pdf(\?|$)/i.test(url);
const bare = (url) => new URL(url).hostname.replace(/^www\./, "");

export function links(html, base) {
  const out = new Map();
  for (const piece of html.split(/<a(?=\s)/i).slice(1, 3000)) {
    const m = /^[^<>]*?\shref\s*=\s*["']([^"'#]+)[^<>]*>([\s\S]*)$/i.exec(piece.slice(0, 3000).split(/<\/a\s*>/i)[0]);
    if (!m) continue;
    let url;
    try { url = new URL(plain(m[1]), base); } catch (_) { continue; }
    if (!/^https?:$/.test(url.protocol) || bare(url) !== bare(base) && !isPicture(url.href) && !isPdf(url.href)) continue;
    const said = plain(m[2].replace(/<[^<>]+>/g, " ")).replace(/\s+/g, " ").trim().slice(0, 60);
    if (!out.has(url.href) || said && !out.get(url.href)) out.set(url.href, said);
  }
  return [...out].map(([url, said]) => ({ url, said }));
}
export function pictures(html, base) {
  const out = new Set();
  for (const [tag] of html.matchAll(/<img\b[^<>]{0,3000}>/gi)) {
    const src = (/\ssrc\s*=\s*["']([^"']+)/i.exec(tag) || /\sdata-src\s*=\s*["']([^"']+)/i.exec(tag) || [])[1];
    const wide = +((/\swidth\s*=\s*["']?(\d+)/i.exec(tag) || [])[1] || 0);
    if (!src || src.startsWith("data:") || /\.svg|logo|icon/i.test(src) || wide && wide < 300) continue;
    try { out.add(new URL(plain(src), base).href); } catch (_) { /* no address */ }
  }
  return [...out].slice(0, 14);
}
