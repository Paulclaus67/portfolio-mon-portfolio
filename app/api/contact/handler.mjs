import { validateContact } from "../../contact.mjs";

const maxBytes = 16 * 1024;
const windowMs = 10 * 60 * 1000;

function result(status, extra = {}) {
  const headers = { "Cache-Control": "no-store" };
  if (status === 429) headers["Retry-After"] = String(windowMs / 1000);
  return Response.json({ ok: status === 200, ...extra }, { status, headers });
}

// Limit the stream too, since chunked requests need not send Content-Length.
async function readInput(request) {
  if (Number(request.headers.get("content-length")) > maxBytes) return undefined;
  const reader = request.body?.getReader();
  if (!reader) throw new Error("Missing body");
  const chunks = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel();
      return undefined;
    }
    chunks.push(value);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

export function contactEnabled(id) {
  return typeof id === "string" && /^[a-z0-9]{6,32}$/i.test(id);
}

export function createHandler({ id, send = fetch, now = Date.now, vercel = false }) {
  // A bounded guard per running instance. Keep the provider's spam filtering enabled.
  const requests = new Map();
  function limited(key) {
    const time = now();
    for (const [ip, entry] of requests) {
      if (entry.until > time) break;
      requests.delete(ip);
    }
    const current = requests.get(key);
    if (current) return ++current.count > 5;
    if (requests.size >= 4096) return true;
    requests.set(key, { count: 1, until: time + windowMs });
    return false;
  }

  return async function handle(request) {
    // Next may resolve request.url against the internal server instead of the public host.
    const url = new URL(request.url);
    const host = request.headers.get("host") || url.host;
    const origin = (vercel ? "https:" : url.protocol) + "//" + host;
    if (request.headers.get("origin") !== origin || request.headers.get("sec-fetch-site") === "cross-site") {
      return result(403);
    }
    if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
      return result(415);
    }
    let input;
    try { input = await readInput(request); }
    catch { return result(400); }
    if (input === undefined) return result(413);
    if (!input || typeof input !== "object" || Array.isArray(input) || input.website) return result(400);
    const { fields, invalid } = validateContact(input);
    if (invalid.length) return result(422, { invalid });
    if (!contactEnabled(id)) return result(503);
    const ip = vercel ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim() : null;
    if (limited(ip || "local")) return result(429);

    try {
      const response = await send("https://formspree.io/f/" + id, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(fields),
        redirect: "error",
        signal: AbortSignal.timeout(8000),
      });
      if (response.status === 429) return result(429);
      if (!response.ok) return result(502);
      const receipt = await response.json();
      return result(receipt?.ok === true ? 200 : 502);
    } catch {
      return result(502);
    }
  };
}
