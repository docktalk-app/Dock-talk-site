// One question to the AI, answered in a fixed form. Netlify's AI Gateway gives the addresses and keys by itself; the use counts as credits.
// If the first model doesn't answer, the second is asked, as long as there is time. Nothing is asked twice by itself.
import { book, credits, notes } from "./purse.mjs";

const first = { name: "gpt-6-luna", base: () => process.env.OPENAI_BASE_URL, key: () => process.env.OPENAI_API_KEY };
const second = { name: "claude-haiku-5-5", base: () => process.env.ANTHROPIC_BASE_URL, key: () => process.env.ANTHROPIC_API_KEY };
const root = (base) => base.replace(/\/+$/, "").replace(/\/v1$/, "");
const failed = (why, over) => Object.assign(new Error(why), { over });

async function post(url, headers, body, until) {
  const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body), signal: AbortSignal.timeout(Math.max(1, until - Date.now())) });
  const j = await r.json().catch(() => null);
  if (!r.ok || !j || j.error) throw failed(`the AI answers ${r.status} ${JSON.stringify((j && j.error) || "").slice(0, 200)}`);
  return j;
}
async function askFirst({ system, text, file, schema, max }, until, used) {
  const data = file && `data:${file.type};base64,${file.body.toString("base64")}`;
  const seen = !file ? [] : [file.type === "application/pdf" ? { type: "file", file: { filename: "menu.pdf", file_data: data } } : { type: "image_url", image_url: { url: data } }];
  const j = await post(`${root(first.base())}/v1/chat/completions`, { authorization: `Bearer ${first.key()}` }, {
    model: first.name, reasoning_effort: "low", max_completion_tokens: max,
    messages: [{ role: "system", content: system }, { role: "user", content: [{ type: "text", text }, ...seen] }],
    response_format: { type: "json_schema", json_schema: { name: "read", strict: true, schema } },
  }, until);
  used(j.usage && j.usage.prompt_tokens, j.usage && j.usage.completion_tokens);
  const c = j.choices && j.choices[0];
  if (!c || c.message.refusal || c.finish_reason === "content_filter") throw failed("no answer given", true);
  if (c.finish_reason !== "stop") throw failed(`ended early: ${c.finish_reason}`);
  return JSON.parse(c.message.content);
}
async function askSecond({ system, text, file, schema, max }, until, used) {
  const source = file && { type: "base64", media_type: file.type, data: file.body.toString("base64") };
  const seen = !file ? [] : [{ type: file.type === "application/pdf" ? "document" : "image", source }];
  const j = await post(`${root(second.base())}/v1/messages`, { "x-api-key": second.key(), "anthropic-version": "2023-06-01" }, {
    model: second.name, max_tokens: max, system, messages: [{ role: "user", content: [...seen, { type: "text", text }] }],
    tools: [{ name: "read", description: "Writes down what was read.", input_schema: schema }], tool_choice: { type: "tool", name: "read" },
  }, until);
  used(j.usage && j.usage.input_tokens, j.usage && j.usage.output_tokens);
  const got = (j.content || []).find((c) => c.type === "tool_use");
  if (!got || j.stop_reason === "max_tokens" || j.stop_reason === "refusal") throw failed("no whole answer", true);
  return got.input;
}
first.ask = askFirst;
second.ask = askSecond;
const there = (m) => !!(m.base() && m.key());

// The most a question can cost: a letter is never more than half a token here, a picture or a PDF is reckoned high.
const most = (q) => credits((q.system.length + q.text.length + JSON.stringify(q.schema).length) / 2 + (!q.file ? 0 : q.file.type === "application/pdf" ? 100000 : 10000), q.max);
async function paid(model, question, until) {
  const settle = await book(most(question));
  let cost;
  try { return await model.ask(question, until, (tokensIn, tokensOut) => { if (tokensIn >= 0 && tokensOut >= 0) cost = credits(tokensIn, tokensOut); }); }
  finally { if (cost !== undefined) await settle(cost); } // no word about the cost: the most stays booked
}

let use = []; // the models that have shown they can do it
export async function ask(question, until) {
  let why = failed("no AI is set up");
  for (const model of use) {
    if (until - Date.now() < 12000) break;
    try { return await paid(model, question, until); } catch (e) { why = e; }
    if (why.over || why.full) throw why; // it chose not to answer, or there are no credits left: nobody else is asked
    console.warn("read-site:", model.name, why.message);
  }
  throw why;
}

// Before anything is read, each model shows once that it is there, that it sees a picture and that it keeps to the form. The outcome is kept for a month, a no for a day.
const CLAM = "iVBORw0KGgoAAAANSUhEUgAAAWgAAABgAQAAAAAYutWhAAACg0lEQVR42u2XMW7UQBSGvxlb2AXSLh0F2jU9BSdgDaeg3BvQUiB2EAUpcwTECTgBOBIHiDhA5ECTCrwoxSBN5qfYMbEXJSgVQrKrN9bnf978896TbMQNHstET/RET/RE/ztabriQ/NJnGj1+EAdJUruRJCS1mTdjuhvEcaPjldysp535izYrUfR0dqrTq+m4Ecs4ey1JFrh9d/+wfhD/OORBxbxOnmieE8f0bBAf/+AzsVokOlb2OiNriMB84HeEx46DA4CfNcC2SvTtc2hBye+wkr4qsNxmRlJYzyJSU6RDLjaKK7/p0ilD2utMFwC89QBNSNoLRyQf3byFlWP9DGD2AuDNh742HBAagP6jiGk+cQjAvDYe3X2Y6JMjLHk91rZgKIFQLfD0xwLriC0NY09Y6PduJbEqE/3NQQWdG+WNNeXI6F2lmnO3g9xYO6YLr+d4qBONOyRi23bsyVGlnXYjSsKrMtHrc2jpmnHeNSZpm0uvgHsRW5ntwUj7AksJEBCecNmLH4ng9upkeSIPkDdQkm/6fozvAdZPB7djCWtMcZnJQPsAC0uXtPOGVN+7vJvvePKmp6NzsQUz9sTZ5Al3KKFmUCfVeJ5EPCfJEzqAgTa2f5mDbaOF0j3pPQFf2LafN9YVF8NZ1YV0KztP2i+U0PVV9fI5tLh3/azKTtXJP8q23ksKRSYvFWd97xwpruKquJw+6rLA/W3nJYW68Bg5Eo0RiFk/T9aWEkudPKnKHP32xHALcLue301NxUyvTpP2w43HyKcuVrsUyKnPZG+qbcbrOIj/HDv53jq6m0x7ez3dXK39Z97hRnlzo7zD3jq7ls6bq/cx0z/JRE/0RP8H9C+pgBrVi5OfHgAAAABJRU5ErkJggg=="; // a picture that says: Clam pie $19
const trial = { system: "You read a restaurant's menu.", text: "Write down the dish and its price.", file: { type: "image/png", body: Buffer.from(CLAM, "base64") }, max: 1000,
  schema: { type: "object", properties: { dish: { type: "string" }, price: { type: "string" } }, required: ["dish", "price"], additionalProperties: false } };
export async function prove() {
  const models = [first, second], was = await notes.read("proof").catch(() => null), day = 864e5;
  const same = was && models.every((m) => was.seen[m.name]) && Date.now() - was.at < (models.every((m) => was.seen[m.name].ok) ? 30 * day : day);
  const seen = same ? was.seen : Object.fromEntries(await Promise.all(models.map(async (m) => {
    if (!there(m)) return [m.name, { ok: false, there: false }];
    try {
      const { dish, price } = await paid(m, trial, Date.now() + 15000);
      const form = typeof dish === "string" && typeof price === "string", picture = form && /clam pie/i.test(dish) && /\b19\b/.test(price);
      return [m.name, { ok: form && picture, there: true, form, picture }];
    } catch (e) { if (e.full) throw e; console.warn("read-site:", m.name, e.message); return [m.name, { ok: false, there: !/answers (401|403|404)/.test(e.message), why: e.message.slice(0, 160) }]; }
  })));
  if (!same) await notes.write("proof", { at: Date.now(), seen }).catch(() => {});
  use = models.filter((m) => there(m) && seen[m.name].ok);
  return { ok: use.length > 0, seen };
}
