#!/usr/bin/env node
/* Watcher's text spreadsheet: every piece of entry text on the site, one row per title, subtitle or paragraph, so the
   owner can edit wording in a spreadsheet instead of in index.html. See tools/EDITING.md.

     node tools/text-sheet.mjs export site-text.csv     write the spreadsheet (CSV, UTF-8)
     node tools/text-sheet.mjs import edited.csv        apply every row whose Text differs from its Original

   Import changes only the rows that were edited, and only if the site still holds that row's Original text (otherwise
   the row is reported and skipped, so a newer change on the site is never overwritten). Run check.mjs and
   build-pages.mjs afterwards: an edit that removes a cited phrase is caught there. No packages needed (Node 18+). */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import {fileURLToPath} from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FILE = path.join(ROOT, "index.html");
let html = fs.readFileSync(FILE, "utf8");

/* where each kind of entry lives, and which of its fields are text a reader sees */
const TABLES = [
  {name: "PEOPLE", where: "Person", kind: "obj", fields: [["t", "Name"], ["a", "Also known as"], ["s", "Subtitle"], ["d", "Paragraph"]]},
  {name: "PEOPLE+", after: "PEOPLE=PEOPLE.concat(", where: "Person", kind: "obj", fields: [["t", "Name"], ["a", "Also known as"], ["s", "Subtitle"], ["d", "Paragraph"]]},
  {name: "CLAIMS", where: "Claim", kind: "obj", fields: [["t", "Claim title"], ["byt", "Claimed by"], ["venue", "Where it was claimed"], ["c", "The claim"], ["r", "The official record"]]},
  {name: "BASE", where: "Org chart", kind: "obj", fields: [["t", "Name"], ["s", "Subtitle"], ["d", "Paragraph"]]},
  {name: "mapdata", where: "Map place", kind: "json", fields: [["t", "Name"], ["s", "Subtitle"], ["d", "Paragraph"]]},
  {name: "TLM", where: "Timeline", kind: "row", fields: [[2, "Title"], [5, "Paragraph"]]},
  {name: "TLBK", where: "Book or film", kind: "row", fields: [[2, "Title"], [4, "Paragraph"]]},
  {name: "MORE", where: "More text", kind: "map", fields: [["", "Paragraph"]]},
  {name: "KF", where: "Key facts", kind: "map", fields: [["", "Key fact"]]},
  {name: "IMG", where: "Photo caption", kind: "map", fields: [[4, "Caption"]]},
];

/* the span [start, end) of a table's literal in the page */
function span(t) {
  if (t.kind === "json") {
    const open = '<script id="mapdata" type="application/json">', i = html.indexOf(open);
    return [i + open.length, html.indexOf("</script>", i)];
  }
  const after = t.after || "var " + t.name + "=", i = html.indexOf(after);
  if (i < 0) throw new Error(`couldn't find ${t.name} in index.html`);
  const j = i + after.length;
  return [j, match(j) + 1];
}
/* index of the bracket that closes the one at i, skipping strings */
function match(i) {
  const open = html[i], close = open === "{" ? "}" : "]";
  let d = 0, str = null;
  for (let k = i; k < html.length; k++) {
    const c = html[k];
    if (str) { if (c === "\\") { k++; continue; } if (c === str) str = null; continue; }
    if (c === '"' || c === "'") str = c; else if (c === open || c === (open === "{" ? "[" : "{")) d++;
    else if ((c === close || c === (close === "}" ? "]" : "}")) && !--d) return k;
  }
  throw new Error("unbalanced brackets at " + i);
}
const read = t => { const [a, b] = span(t); const src = html.slice(a, b);
  return t.kind === "json" ? JSON.parse(src) : vm.runInNewContext("(" + src + ")", {NOWY: 2100}); };

/* the span of one entry inside its table */
function entrySpan(t, id) {
  const [a, b] = span(t), body = html.slice(a, b);
  const pats = t.kind === "obj" ? [`{id:"${id}",`] : t.kind === "json" ? [`{"id":"${id}",`, `{"id": "${id}",`]
    : t.kind === "row" ? [`["${id}",`] : [`"${id}":[`, `"${id}": [`];
  for (const p of pats) {
    const i = body.indexOf(p);
    if (i < 0) continue;
    if (body.indexOf(p, i + 1) >= 0) throw new Error(`${id} appears twice in ${t.name}`);
    const s = a + i + (t.kind === "map" ? p.length - 1 : 0);
    return [s, match(s) + 1];
  }
  return null;
}
/* every string literal in [a, b): its span and value */
function strings(a, b) {
  const out = [];
  for (let k = a; k < b; k++) {
    const c = html[k];
    if (c !== '"' && c !== "'") continue;
    let e = k + 1;
    for (; e < b; e++) { if (html[e] === "\\") { e++; continue; } if (html[e] === c) break; }
    out.push([k, e + 1, vm.runInNewContext(html.slice(k, e + 1))]);
    k = e;
  }
  return out;
}

/* one row per piece of text */
function rows() {
  const CITE = read({name: "CITE", kind: "obj"}), out = [];
  const cited = (id, text) => (CITE[id] || []).map(c => c[1]).filter(p => text.includes(p)).join(" | ");
  for (const t of TABLES) {
    const data = t.kind === "json" ? read(t).pins : read(t);
    const list = t.kind === "map" ? Object.entries(data) : data;
    for (const e of list) {
      const id = t.kind === "obj" || t.kind === "json" ? e.id : e[0];
      const title = t.kind === "obj" || t.kind === "json" ? e.t : t.kind === "row" ? e[2] : "";
      for (const [f, label] of t.fields) {
        let v = t.kind === "map" ? e[1] : e[f];
        if (t.name === "IMG") v = e[1][4];
        if (t.name === "KF") v = e[1].map(kv => kv[1]);
        if (v == null || v === "") continue;
        const vs = Array.isArray(v) ? v : [v];
        vs.forEach((x, n) => { if (typeof x === "string" && x) out.push({where: t.where, table: t.name, id, title: title || "",
          field: label + (vs.length > 1 || label === "Paragraph" || label === "Key fact" ? " " + (n + 1) : ""), text: x, cites: cited(id, x)}); });
      }
    }
  }
  return out;
}

/* CSV, RFC 4180 */
const csvCell = v => /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
function parseCsv(s) {
  const out = []; let row = [], cell = "", q = false;
  s = s.replace(/^\uFEFF/, "");
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) { if (c === '"') { if (s[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; continue; }
    if (c === '"') q = true; else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && s[i + 1] === "\n") i++; row.push(cell); out.push(row); row = []; cell = ""; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); out.push(row); }
  return out;
}
const HEAD = ["Where", "ID", "Entry", "Part", "Text (edit this)", "Cited phrases (keep these words)", "Original (don't edit)", "Table"];

const [cmd, file] = process.argv.slice(2);
if (cmd === "export" && file) {
  const r = rows();
  fs.writeFileSync(file, "\uFEFF" + [HEAD, ...r.map(x => [x.where, x.id, x.title, x.field, x.text, x.cites, x.text, x.table])]
    .map(l => l.map(csvCell).join(",")).join("\r\n") + "\r\n");
  console.log(`Wrote ${r.length} rows to ${file}.`);
} else if (cmd === "import" && file) {
  const all = parseCsv(fs.readFileSync(file, "utf8")), head = all[0].map(h => h.trim());
  const col = n => head.indexOf(n), cT = col(HEAD[4]), cO = col(HEAD[6]), cTab = col(HEAD[7]), cId = col(HEAD[1]);
  if ([cT, cO, cTab, cId].some(c => c < 0)) { console.error("The file is missing one of the columns: " + HEAD.join(", ")); process.exit(1); }
  let done = 0; const skipped = [];
  for (const r of all.slice(1)) {
    const text = (r[cT] || "").replace(/\r\n?/g, "\n"), orig = (r[cO] || "").replace(/\r\n?/g, "\n"), id = r[cId], t = TABLES.find(x => x.name === r[cTab]);
    if (!t || !id || text === orig) continue;
    const why = m => skipped.push(`${id}: ${m}\n    "${orig.slice(0, 70)}${orig.length > 70 ? "..." : ""}"`);
    if (!text.trim()) { why("the new text is empty; delete text by asking Claude instead"); continue; }
    if (/<\/|<script/i.test(text)) { why("the new text contains HTML tags"); continue; }
    const sp = entrySpan(t, id);
    if (!sp) { why("this entry is no longer on the site"); continue; }
    const hits = strings(sp[0], sp[1]).filter(s => s[2] === orig);
    if (hits.length !== 1) { why(hits.length ? "this text appears twice in the entry; change it by hand" : "the site's text changed since this sheet was made"); continue; }
    html = html.slice(0, hits[0][0]) + JSON.stringify(text) + html.slice(hits[0][1]);
    done++;
  }
  fs.writeFileSync(FILE, html);
  console.log(`Applied ${done} edit${done === 1 ? "" : "s"}.` + (skipped.length ? `\nSkipped ${skipped.length}:\n  ` + skipped.join("\n  ") : ""));
  console.log("Now run: node tools/check.mjs && node tools/build-pages.mjs");
} else {
  console.log("Usage:\n  node tools/text-sheet.mjs export site-text.csv\n  node tools/text-sheet.mjs import edited.csv");
}
