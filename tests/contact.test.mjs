import test from "node:test";
import assert from "node:assert/strict";
import { createHandler, contactEnabled } from "../app/api/contact/handler.mjs";

const origin = "https://portfolio.example";
const id = "testform";
const fields = { name: "Léa D’Arcy", email: "lea+test@example.org", message: "Bonjour Paul,\nune question sur FitForge." };
const request = (input = fields, headers = {}) => new Request(origin + "/api/contact", {
  method: "POST",
  headers: { origin, "content-type": "application/json", ...headers },
  body: typeof input === "string" ? input : JSON.stringify(input),
});
const ok = async () => Response.json({ ok: true });

test("validates the configured identifier and never forwards in draft mode", async () => {
  for (const bad of [undefined, "", "https://example.com", "../contact", "test?key"]) {
    assert.equal(contactEnabled(bad), false);
    const handler = createHandler({ id: bad, send: assert.fail });
    assert.equal((await handler(request())).status, 503);
  }
});

test("sends the three trimmed fields to a fixed address and returns no personal data", async () => {
  const submitted = [];
  const handler = createHandler({ id, send: (url, opts) => {
    submitted.push([url, opts.method, JSON.parse(opts.body)]);
    return ok();
  }});
  const response = await handler(request({ ...fields, name: "  " + fields.name, website: "", to: "other@example.org" }));
  assert.equal(response.status, 200);
  assert.deepEqual(submitted, [["https://formspree.io/f/testform", "POST", fields]]);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.deepEqual(await response.json(), { ok: true });
});

test("compares the browser origin with the public host behind Next and Vercel", async () => {
  for (const [vercel, host, origin] of [
    [false, "127.0.0.1:3033", "http://127.0.0.1:3033"],
    [true, "portfolio.example", "https://portfolio.example"],
  ]) {
    const handler = createHandler({ id, send: ok, vercel });
    const post = origin => handler(new Request("http://localhost:3033/api/contact", {
      method: "POST", headers: { origin, host, "content-type": "application/json" },
      body: JSON.stringify(fields),
    }));
    assert.equal((await post(origin)).status, 200);
    assert.equal((await post("http://localhost:3033")).status, 403);
  }
});

test("rejects malformed, oversized, foreign and automated requests", async () => {
  const handler = createHandler({ id, send: assert.fail });
  for (const [req, status] of [
    [request("{"), 400],
    [request(null), 400],
    [request(fields, { "sec-fetch-site": "cross-site" }), 403],
    [request({ ...fields, email: "lea@x..com" }), 422],
    [request("x".repeat(16500)), 413],
    [request(fields, { "content-length": "50000" }), 413],
    [request(fields, { "content-type": "text/plain" }), 415],
    [request(fields, { origin: "https://elsewhere.example" }), 403],
    [request({ ...fields, website: "spam" }), 400],
    [request({ ...fields, name: "  " }), 422],
    [request({ ...fields, email: "lea@example.org\r\nBcc: other@example.org" }), 422],
    [request({ ...fields, email: "lea@" }), 422],
    [request({ ...fields, message: "   hi     " }), 422],
    [request({ ...fields, message: "x".repeat(2501) }), 422],
    [request({ ...fields, message: [] }), 422],
  ]) assert.equal((await handler(req)).status, status);
});

test("rate limit resets after ten minutes and applies per forwarded address", async () => {
  let time = 0;
  const handler = createHandler({ id, vercel: true, now: () => time, send: ok });
  const post = ip => handler(request(fields, { "x-vercel-forwarded-for": ip }));
  for (let i = 0; i < 5; i++) assert.equal((await post("192.0.2.1")).status, 200);
  const blocked = await post("192.0.2.1");
  assert.equal(blocked.status, 429);
  assert.equal(blocked.headers.get("retry-after"), "600");
  assert.equal((await post("192.0.2.2")).status, 200);
  time += 600000;
  assert.equal((await post("192.0.2.1")).status, 200);
});

test("never report success on timeout, rejected or ambiguous responses", async () => {
  for (const [send, status] of [
    [async () => { throw new Error("offline"); }, 502],
    [async () => Response.json({ ok: false }), 502],
    [async () => new Response("<html>check</html>"), 502],
    [async () => new Response(null, { status: 429 }), 429],
    [async () => new Response(null, { status: 500 }), 502],
  ]) {
    const response = await createHandler({ id, send })(request());
    assert.equal(response.status, status);
    assert.deepEqual(await response.json(), { ok: false });
  }
});
