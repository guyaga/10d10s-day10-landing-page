#!/usr/bin/env node
// Setup check for landing-page-builder. Reads only; never logs in, buys or deploys anything.
// usage: node scripts/doctor.mjs
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const win = process.platform === "win32";
function run(cmd, args = [], timeout = 90000) {
  const r = spawnSync(cmd, args, { encoding: "utf8", timeout, shell: win, stdio: ["ignore", "pipe", "pipe"] });
  return { ok: r.status === 0, out: `${r.stdout || ""}${r.stderr || ""}`.replace(/\x1b\[[0-9;]*m/g, "") };
}
const has = (cmd) => run(win ? "where" : "command", win ? [cmd] : ["-v", cmd], 10000).ok;
let needed = 0;
function row(state, what, next) {
  const tag = { ok: "OK  ", need: "FIX ", opt: "--  " }[state];
  if (state === "need") needed++;
  console.log(`  ${tag}  ${what}${state !== "ok" && next ? `\n          -> ${next}` : ""}`);
}

console.log("landing-page-builder doctor\n");
console.log("Required");
const major = Number(process.versions.node.split(".")[0]);
row(major >= 20 ? "ok" : "need", `Node ${process.versions.node}`, "install Node 20+ (LTS) from nodejs.org");
row(has("git") ? "ok" : "need", "Git", "install Git from git-scm.com");

console.log("\nImages for the 3 directions (one of these)");
const key = !!process.env.OPENAI_API_KEY;
row(key ? "ok" : "opt", "OPENAI_API_KEY (GPT Image 2.5, about 5 cents a direction image)",
  "create a key at platform.openai.com/api-keys and set OPENAI_API_KEY (the org must be verified for GPT Image)");
const codex = has("codex");
row(codex ? "ok" : "opt", "Codex CLI (images on a ChatGPT plan, no API cost)",
  "npm i -g @openai/codex   then   codex login   (browser sign-in with ChatGPT)");
if (!key && !codex) { needed++; console.log("          !! no image route yet: set up one of the two above"); }

console.log("\nBrand (optional)");
const bk = join(homedir(), ".claude", "skills", "brand-kit", "cli.mjs");
if (existsSync(bk)) {
  const r = run("node", [bk, "show"], 20000);
  const name = r.ok ? (r.out.match(/"name":\s*"([^"]+)"/) || [])[1] : null;
  row(name ? "ok" : "opt", `brand-kit installed${name ? `, active brand: ${name}` : ", no active brand"}`,
    "ask Claude: \"make a brand kit from https://your-site.com\"");
} else row("opt", "brand-kit skill (reuses your colours, fonts and logo)", "install it from https://github.com/guyaga/brand-kit");
const firecrawl = has("firecrawl");
row(firecrawl ? "ok" : "opt", "Firecrawl CLI (reads an existing site)", "npm i -g firecrawl-cli   then   firecrawl login");

console.log("\nBackend: Convex (forms, sign-in, data)");
const cv = run("npx", ["-y", "convex@latest", "login", "status"], 150000);
if (/Status:\s*Logged in/i.test(cv.out)) row("ok", "Convex CLI reachable and logged in");
else if (/not logged in|no convex account token/i.test(cv.out)) row("opt", "Convex CLI reachable, not logged in yet",
  "inside your project: npm install convex && npx convex dev   (opens the browser to sign in, free tier)");
else row("opt", "Convex CLI (runs through npx, nothing to install globally)",
  "inside your project: npm install convex && npx convex dev   (browser sign-in). Fallback: CONVEX_DEPLOY_KEY from the dashboard");

console.log("\nHosting: Netlify (front end)");
if (has("netlify")) {
  const ns = run("netlify", ["status"], 60000);
  const v = run("netlify", ["--version"], 30000).out.split(" ")[0].trim();
  if (/Current Netlify User/i.test(ns.out)) row("ok", `${v} logged in`);
  else row("opt", `${v} installed, not logged in`, "netlify login   (opens the browser). Fallback: NETLIFY_AUTH_TOKEN");
} else row("opt", "Netlify CLI", "npm i -g netlify-cli   then   netlify login   (browser sign-in, free tier)");

console.log("\nChecks (run through npx on first use)");
const pw = run("npx", ["-y", "playwright@latest", "--version"], 150000);
row(pw.ok ? "ok" : "opt", `Playwright ${pw.ok ? pw.out.trim().split("\n").pop() : ""} (screenshots at 1440 and 390)`,
  "npx playwright install chromium");
const lh = run("npx", ["-y", "lighthouse@latest", "--version"], 150000);
row(lh.ok ? "ok" : "opt", `Lighthouse ${lh.ok ? lh.out.trim().split("\n").pop() : ""} (speed, accessibility, SEO)`,
  "needs Chrome or Edge installed; npx -y lighthouse --version");

console.log(needed ? `\n${needed} thing(s) to fix above. Then run this check again.`
  : "\nReady. Ask Claude: \"Build me a landing page for ...\" - it will plan with you first.");
console.log("Nothing was deployed, bought or changed by this check.");
process.exit(needed ? 1 : 0);
