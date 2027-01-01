import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Inspect the generated HTML, before hydration and without a running server.
const read = file => readFileSync(".next/server/app/" + file, "utf8");
const sitemap = read("sitemap.xml.body");
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]));
const descriptions = new Set();
const urls = new Set(pages.map(page => page.href));
assert.equal(urls.size, 10);
assert.ok(pages.some(page => page.pathname === "/projets/pixelcheck"));
assert.equal(pages.length, urls.size);
const { origin } = pages[0];
assert.match(origin, /^https:\/\//);
assert.ok(read("robots.txt.body").includes("Sitemap: " + origin + "/sitemap.xml"));

for (const { href, pathname } of pages) {
  const html = read((pathname === "/" ? "index" : pathname.slice(1)) + ".html");
  const head = html.split("</head>")[0];
  const en = pathname.startsWith("/en");
  const slug = pathname.split("/")[2] ? pathname.split("/").pop() : null;
  const frPath = slug ? "/projets/" + slug : "/";
  const enPath = slug ? "/en/projects/" + slug : "/en";
  assert.ok(head.includes('<html lang="' + (en ? "en" : "fr") + '"'), href);
  assert.doesNotMatch(head, /localhost|noindex/);
  assert.equal(new URL(head.match(/rel="canonical" href="([^"]+)"/)[1]).href, href);
  assert.equal(new URL(head.match(/property="og:url" content="([^"]+)"/)[1]).href, href);
  const image = slug === "pixelcheck" ? "/captures/pixelcheck.png" : "/opengraph-image";
  assert.ok(head.includes('property="og:image" content="' + origin + image + '"'), href);
  const description = head.match(/name="description" content="([^"]+)"/)[1];
  assert.ok(!descriptions.has(description), href);
  descriptions.add(description);
  const alternates = Object.fromEntries([...head.matchAll(/rel="alternate" hreflang="([^"]+)" href="([^"]+)"/gi)]
    .map(([, lang, url]) => [lang, new URL(url).href]));
  assert.deepEqual(alternates, { fr: origin + frPath, en: origin + enPath, "x-default": origin + frPath });
  assert.ok(urls.has(alternates.fr) && urls.has(alternates.en));
  assert.ok(html.includes('class="language" href="' + (en ? frPath : enPath) + '"'), href);
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])["@graph"];
  const person = graph.find(item => item["@type"] === "Person");
  assert.equal(person.address.addressLocality, "Strasbourg");
  const page = graph.find(item => item["@type"] === (slug ? "WebPage" : "ProfilePage"));
  assert.equal(page.url, href);
  assert.equal((slug ? page.mainEntity.creator : page.mainEntity)["@id"], person["@id"]);
}
console.log("SEO et liens de langue vérifiés sur les " + urls.size + " pages de " + origin);
