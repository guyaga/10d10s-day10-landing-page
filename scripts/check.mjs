#!/usr/bin/env node
// Look at the real page: full-page screenshots at 1440 and 390, Lighthouse on phone settings, and the SEO basics.
// usage: node scripts/check.mjs http://localhost:4173 [--out checks] [--no-lighthouse]
// Needs: npx (Playwright and Lighthouse are fetched on first use), Chrome or Edge for Lighthouse.
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";

const argv = process.argv.slice(2);
const url = argv.find((a) => /^https?:/.test(a));
if (!url) { console.error("usage: node scripts/check.mjs <url> [--out checks] [--no-lighthouse]"); process.exit(1); }
const out = resolve(argv.includes("--out") ? argv[argv.indexOf("--out") + 1] : "checks");
mkdirSync(out, { recursive: true });
const win = process.platform === "win32";
const run = (args, timeout = 300000) => spawnSync("npx", ["-y", ...args], { encoding: "utf8", shell: win, timeout });

console.log(`Checking ${url}\n`);
for (const [name, w, h] of [["desktop-1440", 1440, 900], ["phone-390", 390, 844]]) {
  const file = join(out, `${name}.png`);
  let r = run(["playwright@latest", "screenshot", "--full-page", `--viewport-size=${w},${h}`, "--wait-for-timeout=1500", url, file]);
  if (!existsSync(file) && /install/i.test(`${r.stderr}${r.stdout}`)) {
    console.log("  installing Playwright's Chromium (one time)...");
    run(["playwright@latest", "install", "chromium"], 600000);
    r = run(["playwright@latest", "screenshot", "--full-page", `--viewport-size=${w},${h}`, "--wait-for-timeout=1500", url, file]);
  }
  console.log(existsSync(file) ? `  screenshot ${name}: ${file}` : `  screenshot ${name}: FAILED ${(r.stderr || "").slice(-200)}`);
}

// SEO basics straight from the HTML
const html = await fetch(url).then((r) => r.text()).catch(() => "");
const origin = new URL(url).origin;
const has = async (path) => (await fetch(origin + path).catch(() => null))?.ok;
const basics = [
  ["<title>", /<title>[^<]{10,}<\/title>/i.test(html)],
  ["meta description", /<meta[^>]+name="description"[^>]+content="[^"]{50,}/i.test(html)],
  ["lang on <html>", /<html[^>]+lang="/i.test(html)],
  ["canonical", /rel="canonical"/i.test(html)],
  ["og:image", /property="og:image"/i.test(html)],
  ["JSON-LD", /application\/ld\+json/i.test(html)],
  ["/llms.txt", await has("/llms.txt")],
  ["/robots.txt", await has("/robots.txt")],
  ["/sitemap.xml", await has("/sitemap.xml")],
];
const placeholders = (html.match(/\[(Brand|URL|Purpose)\]|example\.com|MISSING/g) || []).length;
console.log("\nSEO basics");
for (const [k, ok] of basics) console.log(`  ${ok ? "OK  " : "FIX "}  ${k}`);
if (placeholders) console.log(`  FIX   ${placeholders} placeholder(s) left in index.html (MISSING, [Brand], example.com)`);

if (!argv.includes("--no-lighthouse")) {
  const report = join(out, "lighthouse.json");
  run(["lighthouse@latest", url, "--quiet", "--output=json", `--output-path=${report}`, "--form-factor=mobile",
    "--only-categories=performance,accessibility,best-practices,seo", "--chrome-flags=--headless=new"], 400000);
  if (existsSync(report)) {
    const lh = JSON.parse(readFileSync(report, "utf8"));
    const target = { performance: 90, accessibility: 95, "best-practices": 90, seo: 100 };
    console.log("\nLighthouse (phone)");
    for (const [id, min] of Object.entries(target)) {
      const s = Math.round((lh.categories[id]?.score ?? 0) * 100);
      console.log(`  ${s >= min ? "OK  " : "FIX "}  ${id.padEnd(15)} ${s}  (target ${min}+)`);
    }
    const fails = Object.values(lh.audits).filter((a) => a.score !== null && a.score < 0.9 && a.scoreDisplayMode === "binary").slice(0, 8);
    if (fails.length) console.log("  to fix: " + fails.map((a) => a.title).join(" · "));
    console.log(`  report: ${report}`);
  } else console.log("\nLighthouse: could not run (needs Chrome or Edge). Screenshots and SEO basics above still count.");
}
console.log("\nNow open the two screenshots next to the chosen direction and answer the five questions in references/design-rules.md §6.");
