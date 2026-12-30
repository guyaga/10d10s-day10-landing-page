#!/usr/bin/env node
// Capture live direction prototypes so the user can judge them fast:
//   <id>-scroll.mp4   desktop scroll recording (1440x900), top to bottom, real wheel scrolling
//   <id>-phone.png    phone first screen (390x844, touch)
//   <id>-full.png     tall desktop page, stitched screen by screen (pinned / sticky scenes show as the visitor sees them)
//   <id>-phone-full.png  the same stitched view at 390 wide
// usage: node scripts/capture.mjs <folder-with-prototypes> [--pages a,b,c] [--out plan/captures] [--port 4321] [--serve]
//   Each prototype is <folder>/<id>/index.html. --serve keeps the local server running afterwards so the user can open them.
// Needs: Playwright (installed once into ~/.cache/landing-page-builder if missing), ffmpeg for mp4 (else the .webm is kept).
import { createServer } from "node:http";
import { readFileSync, existsSync, mkdirSync, readdirSync, statSync, renameSync, rmSync } from "node:fs";
import { join, resolve, extname, normalize } from "node:path";
import { spawnSync } from "node:child_process";
import { homedir } from "node:os";
import { createRequire } from "node:module";

const argv = process.argv.slice(2);
const opt = (k, d) => (argv.includes(k) ? argv[argv.indexOf(k) + 1] : d);
const valued = ["--pages", "--out", "--port"];
const root = resolve(argv.find((a, i) => !a.startsWith("--") && !valued.includes(argv[i - 1])) || "proto");
const out = resolve(opt("--out", "plan/captures"));
const port = Number(opt("--port", 4321));
const pages = (opt("--pages", "") || readdirSync(root).filter((d) => existsSync(join(root, d, "index.html"))).join(",")).split(",").filter(Boolean);
if (!pages.length) { console.error(`No <id>/index.html folders found in ${root}`); process.exit(1); }
mkdirSync(out, { recursive: true });
const win = process.platform === "win32";

// --- Playwright: use a local install, else install once into a cache folder ---
async function loadPlaywright() {
  for (const base of [process.cwd() + "/", join(homedir(), ".cache", "landing-page-builder") + "/"]) {
    try { return createRequire(base)("playwright"); } catch {}
  }
  const cache = join(homedir(), ".cache", "landing-page-builder");
  mkdirSync(cache, { recursive: true });
  console.log("Installing Playwright once into " + cache + " ...");
  spawnSync("npm", ["i", "--no-audit", "--no-fund", "--prefix", cache, "playwright"], { stdio: "inherit", shell: win });
  spawnSync("npx", ["-y", "playwright", "install", "chromium"], { stdio: "inherit", shell: win, cwd: cache });
  return createRequire(cache + "/")("playwright");
}

// --- tiny static server ---
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".mp4": "video/mp4", ".webm": "video/webm", ".json": "application/json", ".glb": "model/gltf-binary", ".woff2": "font/woff2" };
const server = createServer((req, res) => {
  let p = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^([/\\])+/, "");
  let f = join(root, p);
  if (!f.startsWith(root)) { res.writeHead(403).end(); return; }
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, "index.html");
  if (!existsSync(f)) { res.writeHead(404).end("not found"); return; }
  res.writeHead(200, { "Content-Type": TYPES[extname(f).toLowerCase()] || "application/octet-stream" });
  res.end(readFileSync(f));
});
await new Promise((ok) => server.listen(port, ok));
const base = `http://localhost:${port}`;
console.log(`Serving ${root} at ${base}`);

const { chromium } = await loadPlaywright();
const browser = await chromium.launch();
const hasFfmpeg = spawnSync("ffmpeg", ["-version"], { encoding: "utf8", shell: win }).status === 0;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function stitched(url, file, vp, mobile) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: "networkidle" }); await sleep(1800);
  const shots = [];
  for (let i = 0; i < 60; i++) {
    shots.push((await page.screenshot({ type: "jpeg", quality: 82 })).toString("base64"));
    const before = await page.evaluate(() => scrollY);
    if (mobile) await page.evaluate((h) => scrollBy(0, h), vp.height); else { await page.mouse.move(vp.width / 2, vp.height / 2); await page.mouse.wheel(0, vp.height); }
    await sleep(1100);
    if ((await page.evaluate(() => scrollY)) <= before + 2) break;
  }
  await ctx.close();
  const sheet = await browser.newPage({ viewport: { width: vp.width, height: 800 } });
  await sheet.setContent(`<body style="margin:0;background:#000">${shots.map((b) => `<img style="display:block;width:${vp.width}px" src="data:image/jpeg;base64,${b}">`).join("")}</body>`);
  await sheet.screenshot({ path: file, fullPage: true, type: file.endsWith(".png") ? "png" : "jpeg" });
  await sheet.close();
  return shots.length;
}

for (const id of pages) {
  const url = `${base}/${id}/`;
  console.log(`\n${id}: ${url}`);
  const errors = [];
  // 1. desktop scroll recording
  const vdir = join(out, `_video-${id}`);
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, recordVideo: { dir: vdir, size: { width: 1440, height: 900 } } });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(url, { waitUntil: "networkidle" });
  await sleep(2200);
  await page.mouse.move(900, 450);
  // a little cursor play on the first screen, then scroll to the end at reading speed
  for (const [x, y] of [[300, 300], [520, 420], [760, 360], [900, 450]]) { await page.mouse.move(x, y, { steps: 18 }); await sleep(250); }
  for (let i = 0; i < 900; i++) {
    const before = await page.evaluate(() => scrollY);
    await page.mouse.wheel(0, 90); await sleep(45);
    if (i % 20 === 19 && (await page.evaluate(() => scrollY)) <= before + 1) { await sleep(700); if ((await page.evaluate(() => scrollY)) <= before + 1) break; }
  }
  await sleep(1500);
  const video = page.video();
  await ctx.close();
  const webm = await video.path();
  const mp4 = join(out, `${id}-scroll.mp4`);
  if (hasFfmpeg) {
    spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-ss", "1.2", "-i", webm, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "24", "-preset", "veryfast", "-movflags", "+faststart", mp4], { shell: win });
    console.log(existsSync(mp4) ? `  scroll video: ${mp4}` : "  scroll video: ffmpeg failed, webm kept: " + webm);
    if (existsSync(mp4)) rmSync(vdir, { recursive: true, force: true });
  } else { const w = join(out, `${id}-scroll.webm`); renameSync(webm, w); console.log(`  scroll video (install ffmpeg for mp4): ${w}`); }

  // 2. phone first screen
  const pctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const pp = await pctx.newPage();
  pp.on("pageerror", (e) => errors.push("phone: " + e.message));
  await pp.goto(url, { waitUntil: "networkidle" }); await sleep(2200);
  await pp.screenshot({ path: join(out, `${id}-phone.png`) });
  const sideways = await pp.evaluate(() => Math.max(document.documentElement.scrollWidth, innerWidth, visualViewport ? visualViewport.width * visualViewport.scale : 0) > 391);
  await pctx.close();
  console.log(`  phone screen: ${join(out, `${id}-phone.png`)}${sideways ? "  (FIX: page scrolls sideways on phone)" : ""}`);

  // 3. tall pages, stitched
  const n = await stitched(url, join(out, `${id}-full.jpg`), { width: 1440, height: 900 }, false);
  console.log(`  full page (desktop, ${n} screens): ${join(out, `${id}-full.jpg`)}`);
  const m = await stitched(url, join(out, `${id}-phone-full.jpg`), { width: 390, height: 844 }, true);
  console.log(`  full page (phone, ${m} screens): ${join(out, `${id}-phone-full.jpg`)}`);
  console.log(errors.length ? `  console errors: ${[...new Set(errors)].slice(0, 5).join(" | ")}` : "  console errors: none");
}
await browser.close();
if (argv.includes("--serve")) {
  console.log(`\nStill serving at ${base} (Ctrl+C to stop):`);
  for (const id of pages) console.log(`  ${base}/${id}/`);
} else server.close();
