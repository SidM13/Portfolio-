// Verifies index.html JSON-LD and meta stay in sync with src/data and that SEO files exist in dist/.
import { readFileSync, existsSync } from "node:fs";
let ok = true;
const fail = (m) => { console.error("✗ " + m); ok = false; };
const html = readFileSync("index.html", "utf8");
const pubs = readFileSync("src/data/publications.ts", "utf8");
const pubUrls = [...pubs.matchAll(/url: "(https:\/\/(?:medium\.com|nex3\.xyz)\/[^"]+)"/g)].map((m) => m[1]);
const pubDates = [...pubs.matchAll(/date: "(\d{4}-\d{2}-\d{2})"/g)].map((m) => m[1]);
const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
const articles = ld["@graph"].filter((n) => n["@type"] === "Article");
if (articles.length !== pubUrls.length) fail(`JSON-LD has ${articles.length} articles, data has ${pubUrls.length}`);
for (const [i, u] of pubUrls.entries()) {
  const a = articles.find((x) => x.url === u);
  if (!a) fail(`JSON-LD missing article ${u}`);
  else if (a.datePublished !== pubDates[i]) fail(`date mismatch for ${u}: ${a.datePublished} vs ${pubDates[i]}`);
}
const meta = readFileSync("src/utils/meta.ts", "utf8");
const title = meta.match(/HOME_TITLE = "([^"]+)"/)[1];
if (!html.includes(`<title>${title.replace("&", "&amp;")}</title>`)) fail("index.html <title> differs from HOME_TITLE");
for (const tag of ['rel="canonical"', 'property="og:image"', 'name="twitter:card"', 'name="description"']) if (!html.includes(tag)) fail(`missing ${tag}`);
if (/name="robots" content="noindex/.test(html)) fail("index.html is noindex");
if (existsSync("dist")) for (const f of ["robots.txt", "sitemap.xml", "404.html", "og-image.png", "favicon.ico", "documents/Siddharth-Manchanda-Resume.pdf", "documents/Siddharth-Manchanda-Academic-CV.pdf"]) if (!existsSync("dist/" + f)) fail(`dist/${f} missing`);
console.log(ok ? `✓ SEO checks passed (${articles.length} articles in sync)` : "SEO checks failed");
process.exit(ok ? 0 : 1);
