// Netlify Edge Function: a welcome link (/hello/blue-lantern/montauk) shows the restaurant's own name in an email or a message.
// Everyone gets the same page, hello.html. The name is read out of the address and kept nowhere.
import "../../hello-link.js";

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export default async (request) => {
  const url = new URL(request.url);
  const res = await fetch(new URL("/hello.html", url));
  let html = await res.text();
  if (!res.ok) return new Response(html, res);
  const { name } = globalThis.helloLink.from(url.pathname);
  if (name) {
    html = html
      .replace(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + esc(`${name}, lights on.`))
      .replace(/<title>[^<]*/, () => `<title>docktalk. ${esc(name)}`);
  }
  return new Response(html, { status: 200, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=0, must-revalidate", "x-robots-tag": "noindex, nofollow", "content-security-policy": "frame-ancestors 'self'" } });
};

export const config = { path: "/hello/*", onError: "bypass" };
