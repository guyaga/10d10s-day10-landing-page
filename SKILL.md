---
name: landing-page-builder
description: Design and build a real landing page or small site with the user, step by step with approvals - (1) plan the brand, audience, offer, copy and feel (from the brand-kit if present) and get a yes, (2) generate 3 visual directions as images with GPT Image 2.5 for the user to pick, (3) design the remaining sections in the chosen direction for approval, (4) build it in React + Vite with a Convex backend for forms, sign-in and data, check it at desktop and phone width with screenshots and Lighthouse, then put it on a Netlify draft URL and go live only after the user says yes. Hebrew (RTL) or English, SEO and llms.txt included. Use when the user wants a landing page, one-page site, product, event, campaign or portfolio page, a "website for my business", or "דף נחיתה".
allowed-tools: Read, Write, Edit, Bash, Glob, Grep, Skill, Agent, AskUserQuestion
---

# Landing Page Builder

A guided build with four approval gates. Never skip a gate, and never start the next stage before the user says yes.

**Plan → 3 directions → sections → build, check, draft deploy → (yes) → live.**

Skill folder: `~/.claude/skills/landing-page-builder` (below: `$SKILL`). Work in a new project folder the user names (default `./<brand>-landing`).

## 0. Setup check (first run, or when something fails)
`node $SKILL/scripts/doctor.mjs` checks Node, Git, the image route (OpenAI key or Codex CLI), brand-kit, Netlify CLI (installed, logged in), Convex (CLI reachable, logged in), Playwright and Lighthouse. Relay its next steps in plain words. Nothing is bought or deployed by the check.

Read now and keep open: `references/design-rules.md` (how to make it look like a studio made it, not AI). If the `taste-skill` (design-taste-frontend), `soft-skill` or `ui-ux-pro-max` skills are installed, load them too; they add depth to the same rules. `ui-ux-pro-max` can suggest a palette and font pairing: `python ~/.claude/skills/ui-ux-pro-max/scripts/search.py "<product> <industry> <mood>" --design-system -p "<Brand>"`.

## 1. Plan with the user → GATE 1
Build only what the brief asks for. Extra ideas go in a short "optional later" list, never into the build.

**Collect before asking:**
- Brand: `node ~/.claude/skills/brand-kit/cli.mjs show` (active brand; `... path` gives the logo folder). No brand-kit? Read the user's site (Firecrawl CLI `firecrawl scrape <url> --format branding,markdown`, or fetch it), their files, or ask.
- The page: who comes and from where (ad, Instagram, search, a talk); the **one** action they should take; what stops them; what is true and provable (prices, names, numbers, photos, reviews with a source); language (Hebrew = RTL); what the form must do (lead, sign-up, booking, waitlist) and where the leads go.

Ask for what is missing in **one** message (AskUserQuestion when available). Mark anything still unknown as `MISSING` in the copy. Never invent clients, reviews, numbers or awards.

**Generate what the brand doesn't have yet** (and label it as a proposal): palette (hex, one colour owns the page, one is rare), heading + body font (Google Fonts; for Hebrew pick the Hebrew face first: Rubik, Heebo, Assistant, Secular One, Frank Ruhl Libre, Noto Serif Hebrew), the feel in 3 words, the photo world, one signature motion moment. A preset from `references/presets.md` can be a starting point, never the answer.

**Write the words before designing:** the sections in the order of the visitor's questions, with real headlines, body copy, button text and form fields. Three strong sections beat nine. Hebrew: use `hebrew-content-writer` if installed.

**Show the plan** as one compact message or `node $SKILL/scripts/board.mjs plan/plan.json` (writes `plan/board.html` and opens nothing; give the user the path): audience and goal, the one action, sections with copy, palette swatches, fonts, feel, form and backend needs, MISSING list, optional-later list.
**Stop. Ask: "Approve the plan, or what should change?"** Save the approved plan as `plan/plan.json`.

## 2. Three visual directions → GATE 2
Write three ideas that differ **in idea**, not in colour (design-rules §1): "The page behaves like ___, because ___." If another company in the field could use the sentence, look again.

For each, one prompt for the first screen (desktop, 16:10), written into `plan/directions.json` (format in `references/directions.md`). Then generate all three in parallel:
```bash
node $SKILL/scripts/directions.mjs plan/directions.json            # GPT Image 2.5 Sunburst via OPENAI_API_KEY
node $SKILL/scripts/directions.mjs plan/directions.json --dry-run  # prints prompts + cost estimate, no call
node $SKILL/scripts/directions.mjs plan/directions.json --codex    # ChatGPT plan route through Codex CLI, no API cost
```
Default is `quality high`, `2048x1280`, about 5 cents an image (the script prints the real cost). Say the total before running. Add `"ref"` paths in the JSON to pass the real logo or product photo.

Look at all three yourself. If two look related, or one fits any company, rewrite and regenerate that one.
**Stop. Show the three images with their sentence and your recommendation. The user picks one, or mixes ("A's type with C's photo").** Record the choice in `plan/plan.json` (`"direction"`).

## 3. More sections in the chosen direction → GATE 3
Design the rest of the page as UI/UX, in the chosen direction, using the chosen image as `ref` so the world stays the same:
- One image per remaining key section (or two sections per tall image): features / proof / offer / form / footer, plus the **phone** first screen (`1024x1536`). Use `directions.mjs` with a new JSON (`"model": "flare"` and `"quality": "medium"` for cheaper drafts).
- For each section write the UX notes beside it: what the visitor sees first, the interaction (hover, focus, open/close, form states: empty, typing, error, sending, success), and how it collapses at 390 px.
**Stop. Show the sections with the notes. Ask for approval or changes per section.** Fix and regenerate only what was asked.

## 4. Build for real, check, draft deploy → GATE 4
**Stack:** React + Vite (`template/`), plain CSS with design tokens (Tailwind only if the user wants it), GSAP or CSS for the one signature motion, Convex for anything that stores data. Copy the template: `node $SKILL/scripts/new-project.mjs <folder> --name "<Brand>" --lang he|en`, then `npm install`.
- The images set the feeling, proportion, colour and crop. They are not a blueprint: all text is real text, the logo is the real file, no text inside pictures.
- Extra photos: GPT Image 2.5 with the chosen direction as `ref`, saved as WebP/AVIF at the size used. Label made-up photos as AI-made where the law or the client needs it.
- Hebrew: `<html lang="he" dir="rtl">`, logical CSS properties (`margin-inline-start`), Latin names and numbers in `<bdi>`.
- Phone first. Design 390 px as its own layout.
- SEO and llms.txt: `references/seo-llms.md` (title, description, canonical, Open Graph + 1200x630 share image, favicon, JSON-LD, one `h1`, `robots.txt`, `sitemap.xml`, `public/llms.txt`).

**Backend (Convex):** forms, sign-in and data live in Convex (`references/backend-deploy.md`). `npx convex dev` (browser login on first run) creates a dev deployment and writes `VITE_CONVEX_URL` to `.env.local`. The form must really save, with sending, success and error states. Never leave a form that only looks as if it works. Auth only when the brief needs members or an admin view (Convex Auth). Ask before running `npx convex deploy` (production).

**Check (never deliver unseen):**
```bash
npm run build && npm run preview          # serves dist on http://localhost:4173
node $SKILL/scripts/check.mjs http://localhost:4173 --out checks
```
`check.mjs` takes full-page screenshots at 1440 and 390 (Playwright) and runs Lighthouse (phone settings) for performance, accessibility, best practices and SEO, and lists missing SEO basics. Open the screenshots next to the chosen direction image and run design-rules §5. Targets: performance 90+, accessibility 95+, SEO 100, nothing scrolls sideways at 360 px, no console errors, keyboard-only works, reduced motion respected. Fix, rebuild, check again. At least one round of changes after looking.

**Draft deploy (front end only on Netlify):**
```bash
netlify deploy --dir=dist                 # draft URL, not the live site (first time: netlify login, and it asks to link or create a site)
```
**Stop. Send the draft URL, the 1440 + 390 screenshots, the Lighthouse scores, what is still MISSING and the optional-later list. Ask: "Go live?"**
Only after a clear yes: `netlify deploy --prod --dir=dist` (and `npx convex deploy` if the backend is used, after a second yes for production data).

## Rules
- **Never buy, register, renew or connect a domain** unless the user asks for that in this conversation. The Netlify address (`<name>.netlify.app`) is the default.
- No `--prod` deploy, no `convex deploy`, no data deletion without the user's yes in this conversation.
- Never put API keys in the front end. `VITE_*` variables are public; secrets go in Convex environment variables (`npx convex env set`).
- Real facts only. Every number, quote and logo on the page has a source or is marked MISSING.
- Cookie notice, accessibility statement and privacy page where the law or the client needs them (Israel: accessibility statement is required for most businesses).
- The member may ask for a different host or stack: follow the project's existing stack if there is one.

Part of Sparta by Guyaga (https://guyaga.club). If you copy or adapt this skill, keep this credit.
