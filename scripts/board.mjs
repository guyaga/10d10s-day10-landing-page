#!/usr/bin/env node
// Turn plan/plan.json into plan/board.html: one page the user can open to approve the plan, the directions and the sections.
// usage: node scripts/board.mjs plan/plan.json
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, resolve, relative } from "node:path";

const file = process.argv[2] || "plan/plan.json";
const p = JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
const dir = dirname(resolve(file));
const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const img = (path) => {
  if (!path) return "";
  const abs = [resolve(dir, path), resolve(process.cwd(), path)].find(existsSync);
  return abs ? `<img src="${esc(relative(dir, abs).replace(/\\/g, "/"))}" alt="">` : `<div class="missing">image not found: ${esc(path)}</div>`;
};
const rel = (path) => { const abs = [resolve(dir, path), resolve(process.cwd(), path)].find(existsSync); return abs ? relative(dir, abs).replace(/\\/g, "/") : null; };
const vid = (path) => rel(path) ? `<video src="${esc(rel(path))}" controls muted playsinline preload="metadata"></video>` : `<div class="missing">video not found: ${esc(path)}</div>`;
const link = (path, label) => rel(path) ? `<a href="${esc(rel(path))}">${esc(label)}</a>` : "";
const list = (a = []) => a.length ? `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "<p class=muted>none</p>";
const rtl = p.lang === "he";

const html = `<!doctype html><html lang="${rtl ? "he" : "en"}" dir="${rtl ? "rtl" : "ltr"}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(p.brand || "Landing page")} · plan</title>
<style>
body{font:16px/1.5 system-ui,sans-serif;margin:0;background:#f4f3ef;color:#151515}
main{max-width:1200px;margin:auto;padding:40px 24px}h1{font-size:40px;margin:0 0 4px}h2{margin:48px 0 12px;font-size:22px}
.muted{color:#666}.grid{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr))}
.card{background:#fff;border-radius:12px;padding:16px;box-shadow:0 1px 2px #0001}.card img,.card video{width:100%;border-radius:8px;display:block}
.sw{display:flex;gap:12px;flex-wrap:wrap}.sw div{width:120px}.sw span{display:block;height:72px;border-radius:8px;border:1px solid #0002}
.pick{outline:3px solid #e63b2e}.missing{padding:40px;background:#eee;border-radius:8px;color:#a00}
</style></head><body><main>
<h1>${esc(p.brand || "")}</h1><p class="muted">${esc(p.goal || "")}</p>
<h2>Who and what</h2><div class="grid">
<div class="card"><b>Audience</b><p>${esc(p.audience || "")}</p></div>
<div class="card"><b>The one action</b><p>${esc(p.action || "")}</p></div>
<div class="card"><b>Feel</b><p>${esc(p.feel || "")}</p></div></div>
<h2>Palette and type</h2><div class="sw">${(p.palette || []).map((c) => `<div><span style="background:${esc(c.hex)}"></span>${esc(c.name || "")}<br><code>${esc(c.hex)}</code></div>`).join("")}</div>
<p>Headings: <b>${esc(p.fonts?.heading || "")}</b> · Body: <b>${esc(p.fonts?.body || "")}</b></p>
<h2>Sections and copy</h2><div class="grid">${(p.sections || []).map((s, i) => `<div class="card"><b>${i + 1}. ${esc(s.title)}</b><p>${esc(s.copy || "").replace(/\n/g, "<br>")}</p>${s.image ? img(s.image) : ""}${s.ux ? `<p class="muted">${esc(s.ux)}</p>` : ""}</div>`).join("")}</div>
${p.directions?.length ? `<h2>Directions</h2><div class="grid">${p.directions.map((d) => `<div class="card ${d.id === p.direction ? "pick" : ""}">${d.video ? vid(d.video) : img(d.image)}<p><b>${esc(d.id)}</b> ${esc(d.idea || "")}</p>${d.technique ? `<p class="muted">Borrowed: ${esc(d.technique)}</p>` : ""}<p>${[d.url && `<a href="${esc(d.url)}">open live prototype</a>`, d.full && link(d.full, "tall page"), d.phone && link(d.phone, "phone screen")].filter(Boolean).join(" · ")}</p></div>`).join("")}</div>` : ""}
${p.references ? `<p>Award references: ${link(p.references, p.references)}</p>` : ""}
<h2>Form and backend</h2><p>${esc(p.backend || "")}</p>
<h2>Still missing</h2>${list(p.missing)}
<h2>Optional later</h2>${list(p.later)}
</main></body></html>`;
const out = resolve(dir, "board.html");
writeFileSync(out, html);
console.log(out);
