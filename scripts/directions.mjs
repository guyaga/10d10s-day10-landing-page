#!/usr/bin/env node
// Make the design-direction images for a landing page, in parallel, with GPT Image 2.5.
// usage: node scripts/directions.mjs plan/directions.json [--dry-run] [--codex] [--only a,b]
// API route needs OPENAI_API_KEY. --codex uses Codex CLI on a ChatGPT plan instead. No npm packages needed.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { basename, dirname, extname, resolve, join } from "node:path";

const argv = process.argv.slice(2);
const file = argv.find((a) => !a.startsWith("--"));
if (!file) { console.error("usage: node scripts/directions.mjs plan/directions.json [--dry-run] [--codex] [--only a,b]"); process.exit(1); }
const dry = argv.includes("--dry-run"), viaCodex = argv.includes("--codex");
const onlyArg = argv[argv.indexOf("--only") + 1];
const only = argv.includes("--only") && onlyArg ? onlyArg.split(",") : null;

const spec = JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
const base = dirname(resolve(file));
const MODELS = { sunburst: "gpt-image-2.5-sunburst", flare: "gpt-image-2.5-flare", "2.6": "gpt-image-2.6-sunburst" };
const model = MODELS[spec.model || "sunburst"] || spec.model;
const quality = spec.quality || "high", size = spec.size || "2048x1280";
const outDir = resolve(process.cwd(), spec.out || "plan/directions");
const items = (spec.items || []).filter((it) => !only || only.includes(it.id));
if (!items.length) { console.error("No items in the file."); process.exit(1); }
mkdirSync(outDir, { recursive: true });

// USD per million tokens for GPT Image 2.5 (OpenAI pricing page, December 2026). The API's usage figures decide the real cost.
const RATES = { textIn: 5, imageIn: 8, imageOut: 30 };
const costOf = (u) => u ? ((u.input_tokens_details?.text_tokens ?? u.input_tokens ?? 0) * RATES.textIn +
  (u.input_tokens_details?.image_tokens ?? 0) * RATES.imageIn + (u.output_tokens || 0) * RATES.imageOut) / 1e6 : null;
const [w, h] = size.split("x").map(Number);
const estimate = { high: 2e-8, medium: 6e-9, low: 1.5e-9 }[quality] * w * h / (model.includes("flare") ? 2 : 1);

if (dry) {
  for (const it of items) console.log(`\n[${it.id}] ${it.idea || ""}\n${it.prompt}\nrefs: ${(it.ref || []).join(", ") || "none"}`);
  const refs = items.reduce((n, it) => n + (it.ref || []).length, 0);
  console.log(`\n${items.length} image(s), ${model}, ${quality}, ${size}: about $${(estimate * items.length + refs * 0.012).toFixed(2)} in total (estimate, refs included). Nothing was sent.`);
  process.exit(0);
}

const mime = (p) => ({ ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp" }[extname(p).toLowerCase()] || "image/png");
const refPath = (p) => [resolve(base, p), resolve(process.cwd(), p)].find(existsSync);

async function viaApi(it) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw new Error("OPENAI_API_KEY is not set. Set it, or run with --codex (ChatGPT plan), or --dry-run.");
  const refs = (it.ref || []).map((p) => refPath(p) || (() => { throw new Error(`ref not found: ${p}`); })());
  let res;
  if (refs.length) {
    const form = new FormData();
    form.append("model", model); form.append("prompt", it.prompt); form.append("size", size); form.append("quality", quality);
    for (const p of refs) form.append("image[]", new Blob([readFileSync(p)], { type: mime(p) }), basename(p));
    res = await fetch("https://api.openai.com/v1/images/edits", { method: "POST", headers: { Authorization: `Bearer ${key}` }, body: form });
  } else {
    res = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model, prompt: it.prompt, size, quality }),
    });
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error?.message || `HTTP ${res.status}`);
  const b64 = body.data?.[0]?.b64_json;
  if (!b64) throw new Error("no image in the answer");
  const out = join(outDir, `${it.id}.png`);
  writeFileSync(out, Buffer.from(b64, "base64"));
  return { out, cost: costOf(body.usage) };
}

function viaCodexCli(it) {
  const out = join(outDir, `${it.id}.png`);
  const args = ["exec", "-m", process.env.CODEX_MODEL || "gpt-6.3-astra", "--full-auto", "-C", outDir];
  for (const p of it.ref || []) { const r = refPath(p); if (r) args.push("-i", r); }
  args.push("-");
  const prompt = `${it.prompt}\n\nUse the image_generation tool once, ${size} landscape, and save the raw result as ${it.id}.png in the current folder. No Python or PIL, no edits after generation.`;
  const r = spawnSync("codex", args, { input: prompt, encoding: "utf8", shell: process.platform === "win32", timeout: 900000 });
  if (!existsSync(out)) throw new Error(`Codex did not save ${it.id}.png. ${(r.stderr || r.stdout || "").slice(-300)}`);
  return { out, cost: 0 };
}

console.log(`${items.length} direction image(s) · ${viaCodex ? "Codex CLI (ChatGPT plan)" : `${model} · ${quality} · ${size}`}`);
let total = 0, failed = 0;
const jobs = items.map(async (it) => {
  try {
    const r = viaCodex ? viaCodexCli(it) : await viaApi(it);
    if (r.cost != null) total += r.cost;
    console.log(`  ${it.id}: ${r.out}${r.cost != null && !viaCodex ? `  (~$${r.cost.toFixed(4)})` : ""}`);
  } catch (e) { failed++; console.log(`  ${it.id}: FAILED - ${e.message}`); }
});
await Promise.all(jobs);
if (!viaCodex) console.log(`total ~$${total.toFixed(4)}`);
process.exit(failed ? 1 : 0);
