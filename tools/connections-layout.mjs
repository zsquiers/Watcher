#!/usr/bin/env node
/* Precomputes the Connections layout and writes data/connections.json, so the view opens already settled instead of
   running the force layout in the visitor's browser (seconds on a desktop, far longer on a phone).

   The layout is computed by the site's own code: the page is served locally, opened in headless Chromium, and the
   same cgBuild/cgTick functions run to completion. The result is identical to what the live layout would produce.

   Run it from the repository root after adding or changing entries (needs Playwright with Chromium):
     node tools/connections-layout.mjs           writes data/connections.json
     node tools/connections-layout.mjs --check   changes nothing; fails if the file is missing or out of date

   A stale file still works: entries it doesn't know start beside their neighbours and settle in briefly. */
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import {createRequire} from "node:module";
import {fileURLToPath} from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "data", "connections.json");
const CHECK = process.argv.includes("--check");

let chromium;
try { ({chromium} = createRequire(import.meta.url)("playwright")); }
catch (e) { console.error("Playwright is needed: npm install playwright && npx playwright install chromium"); process.exit(2); }

/* a hook that runs the full layout synchronously and returns each dot's position, rounded to 0.1 */
const HOOK = 'window.__cgLayout=function(){CGPOS=null;CG=null;cgBuild();var n=0;while(CG.alpha>0.03&&n<900){cgTick();n++}' +
  'var o={};CG.nodes.slice().sort(function(a,b){return a.id<b.id?-1:1}).forEach(function(x){o[x.id]=[Math.round(x.x*10)/10,Math.round(x.y*10)/10]});return {ticks:n,pos:o}};';
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
if (!html.includes("function cgBuild(){")) { console.error("index.html has no cgBuild function"); process.exit(1); }
const page0 = html.replace("function cgBuild(){", HOOK + "function cgBuild(){");

const TYPES = {".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon"};
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(req.url.split("?")[0]);
  if (p === "/" || p === "/index.html") { res.writeHead(200, {"content-type": "text/html"}); return res.end(page0); }
  const f = path.join(ROOT, path.normalize(p));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, {"content-type": TYPES[path.extname(f)] || "application/octet-stream"}); fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, "127.0.0.1", r));
const url = `http://127.0.0.1:${server.address().port}/`;

const browser = await chromium.launch();
let result;
try {
  const page = await browser.newPage();
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  await page.goto(url, {waitUntil: "load"});
  await page.waitForFunction(() => typeof window.__cgLayout === "function");
  result = await page.evaluate(() => window.__cgLayout());
} finally { await browser.close(); server.close(); }

const out = JSON.stringify({about: "Settled Connections layout, written by tools/connections-layout.mjs", nodes: Object.keys(result.pos).length, pos: result.pos}) + "\n";
const old = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : null;
if (CHECK) {
  if (old === out) { console.log(`data/connections.json is up to date (${Object.keys(result.pos).length} dots).`); process.exit(0); }
  console.error("data/connections.json is missing or out of date: run node tools/connections-layout.mjs"); process.exit(1);
}
fs.writeFileSync(OUT, out);
console.log(`Wrote data/connections.json: ${Object.keys(result.pos).length} dots, ${result.ticks} layout steps, ${(out.length / 1024).toFixed(0)} KB.`);
