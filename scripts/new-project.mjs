#!/usr/bin/env node
// Start a landing page project from the template.
// usage: node scripts/new-project.mjs <folder> --name "Brand" [--lang he|en]
import { cpSync, existsSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const argv = process.argv.slice(2);
const folder = argv.find((a) => !a.startsWith("--") && argv[argv.indexOf(a) - 1] !== "--name" && argv[argv.indexOf(a) - 1] !== "--lang");
const opt = (k, d) => (argv.includes(k) ? argv[argv.indexOf(k) + 1] : d);
const name = opt("--name", "My Brand"), lang = opt("--lang", "en");
if (!folder) { console.error('usage: node scripts/new-project.mjs <folder> --name "Brand" [--lang he|en]'); process.exit(1); }
const dest = resolve(folder);
if (existsSync(dest) && readdirSync(dest).length) { console.error(`${dest} is not empty. Pick a new folder.`); process.exit(1); }

const template = join(dirname(fileURLToPath(import.meta.url)), "..", "template");
cpSync(template, dest, { recursive: true });
renameSync(join(dest, "gitignore.txt"), join(dest, ".gitignore"));
const slug = name.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "landing-page";
const vars = { "{{NAME}}": name, "{{LANG}}": lang, "{{DIR}}": lang === "he" ? "rtl" : "ltr" };
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (!/\.(html|jsx?|tsx?|css|txt|json|xml|toml)$/.test(f)) continue;
    let s = readFileSync(p, "utf8");
    for (const [k, v] of Object.entries(vars)) s = s.split(k).join(v);
    if (f === "package.json") s = s.replace('"name": "landing-page"', `"name": "${slug}"`);
    writeFileSync(p, s);
  }
})(dest);
console.log(`Created ${dest}\nNext: cd "${dest}" && npm install && npm run dev`);
console.log("Backend when the form is needed: npx convex dev  (browser sign-in, writes VITE_CONVEX_URL to .env.local)");
