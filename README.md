<p align="center">
  <img src="cover.jpg" alt="Landing Page Builder" width="100%">
</p>

<h1 align="center">Landing Page Builder</h1>
<p align="center">A Claude Code skill by <a href="https://bestguy.ai">Guy Aga</a> · part of the web pack</p>

## At a glance

- **What it makes:** a real landing page in React + Vite with a working Convex form, built with you in four approved steps and put on a Netlify draft URL, in English or right-to-left Hebrew, with SEO and `llms.txt`.
- **Good for:** a page to book a trial class or a call; a waitlist page for an app; trying 3 live front pages before building anything; a small business site that collects leads.
- **Models and tools:** Firecrawl to study this season's award-winning sites, three.js and scroll animation for the 3 live front-page prototypes, GPT Image 2.5 Sunburst for their pictures (OpenAI API, or Codex CLI on a ChatGPT plan), React + Vite, Convex (forms, sign-in, data), Netlify (hosting), Playwright screenshots and Lighthouse. Optional: Firecrawl CLI to read your current site, Chrome or Edge for Lighthouse.
- **What you need:** Node 20+ and Git. Netlify: `npm i -g netlify-cli`, then `netlify login`. Convex: `npx convex dev` in the project (browser sign-in). Images, CLI first: `npm i -g @openai/codex`, then `codex login`; or an `OPENAI_API_KEY` (organization verified). `node scripts/doctor.mjs` checks all of it. Netlify and Convex free tiers are enough.
- **Cost:** 1-2 cents a picture (about $0.30 for all 3 prototypes in our test), or $0 on a ChatGPT plan through Codex. Netlify and Convex free tiers. It never buys a domain.
- **Time:** the full page, with your approvals at each step, in about an hour or two.
- **Works with:** brand-kit (colours, fonts and logo), gpt2-image (more photos in the chosen direction).
- **Install:** Members: copy the install prompt from the skill's page at guyaga.club. Or by hand: `git clone https://github.com/guyaga/10d10s-day10-landing-page ~/.claude/skills/landing-page-builder`

**What it makes:** a real landing page, built with you step by step. Claude plans the brand, audience, copy and feel with you, studies this season's award-winning sites (Awwwards Site of the Day) and builds **3 live front-page prototypes** that differ in concept and interaction (scroll stories, timelines, 3D with three.js, cursor play), each with a scroll video and a phone screenshot so you can pick fast. Then it designs the other sections (pricing, FAQ, form, footer) in the one you chose, then builds it in **React + Vite** with a **Convex** backend for the form (and sign-in or data if you need them). It checks the page at desktop and phone width with screenshots and Lighthouse, puts it on a **Netlify draft URL**, and goes live only when you say yes. English or Hebrew (right to left), SEO and `llms.txt` included.

**What you need:**
| | Cost | How |
|---|---|---|
| Claude Code, Node 20+, Git | free | nodejs.org, git-scm.com |
| Pictures for the prototypes: an **OpenAI API key** *or* **Codex CLI** on a ChatGPT plan | 1-2 cents a picture (a full set for 3 prototypes was about $0.30 in our test), or $0 on your ChatGPT plan | `OPENAI_API_KEY` from platform.openai.com/api-keys (organization verified) · or `npm i -g @openai/codex` then `codex login` |
| **Netlify** account (hosting) | free tier | `npm i -g netlify-cli` then `netlify login` (browser) |
| **Convex** account (forms, sign-in, data) | free tier | `npx convex dev` inside the project (browser sign-in on first run) |
| Optional: the `brand-kit` skill | free | reuses your colours, fonts and logo |
| Recommended: **Firecrawl CLI** (research of award-winning sites, reading your site) | free tier | `npm i -g firecrawl-cli` then `firecrawl login` (browser). Or `FIRECRAWL_API_KEY` |
| Recommended: **ffmpeg** | free | turns the prototype recordings into mp4 (`winget install Gyan.FFmpeg`, `brew install ffmpeg`) |
| Optional: Chrome or Edge | free | for the Lighthouse check |

The skill never buys or connects a domain. Your page lives on `<name>.netlify.app` until you decide otherwise.

**Install** — paste into Claude Code:
```
Install the landing-page-builder skill from https://github.com/guyaga/10d10s-day10-landing-page: clone it to ~/.claude/skills/landing-page-builder (or "git pull" there if it exists), then run "node scripts/doctor.mjs" in that folder and walk me through anything it marks, one step at a time, in plain words. Don't deploy anything.
```

**First requests to try:**
- "Build me a landing page for my pottery workshop. People come from Instagram, the goal is to book a trial class."
- "Use my brand kit and make a waitlist page for our app, in Hebrew."
- "Show me 3 live directions for a page for my coaching business before building anything."
- "Take the page live." (only after you have seen the draft)

---

## How it works: four steps, four approvals

| Step | What Claude does | What you do |
|---|---|---|
| **1. Plan** | Reads your brand kit or site, asks what's missing in one message, writes the sections and real copy, proposes palette, fonts and feel (`plan/board.html` shows it all on one page) | Approve or change |
| **2. Research + 3 live prototypes** | Scrapes current Awwwards winners with Firecrawl, writes `plan/references.md` (one technique to borrow per site), then builds 3 complete front pages with real motion (GSAP, Lenis, three.js), pictures from GPT Image 2.5, and records a scroll video, a phone screenshot and a tall page of each | Open them, pick one, or mix |
| **3. The other sections** | Designs pricing / cost, FAQ, the form with all its states, footer and the rest in the chosen prototype's language, with UX notes | Approve per section |
| **4. Build** | React + Vite page, Convex form that really saves, SEO + `llms.txt`, screenshots at 1440 and 390, Lighthouse scores, a Netlify **draft** URL | Look, then say "go live" |

Nothing goes live, and no production data is touched, without your yes.

## The tools inside

| Path | What it is |
|---|---|
| `SKILL.md` | The workflow Claude follows |
| `scripts/doctor.mjs` | Checks Node, Git, the image route, brand-kit, Convex and Netlify logins, Playwright and Lighthouse, and prints the next step |
| `scripts/directions.mjs` | Makes the pictures in parallel with GPT Image 2.5 (`--dry-run` shows prompts and cost, `--codex` uses your ChatGPT plan) |
| `scripts/capture.mjs` | Serves the prototypes locally and records a desktop scroll video (mp4), a phone screenshot and tall stitched pages, and lists console errors |
| `scripts/board.mjs` | Turns the plan into one approval page (with the prototype videos and links) |
| `scripts/new-project.mjs` | Starts a project from `template/` |
| `scripts/check.mjs` | Screenshots at 1440 and 390, Lighthouse on phone settings, SEO basics |
| `template/` | React + Vite starter: SEO head, `llms.txt`, robots, sitemap, Netlify config, Convex `leads` table and a form with sending / success / error states |
| `references/` | Design rules, award-site research, prototype rules, the 4 style presets, SEO and llms.txt, the picture file format, Convex and Netlify steps |

## Style presets

Four starting points from the first version are still here (`references/presets.md`): **Organic Tech**, **Midnight Luxe**, **Brutalist Signal**, **Vapor Clinic**. They seed a direction; your brand kit wins when you have one.

## Upgrading from the first version

`git pull` in `~/.claude/skills/landing-page-builder`. The old one-shot build is replaced by the four-step flow, and since late December 2026 the directions are live prototypes instead of single images; images now come from GPT Image 2.5 (or Codex) instead of Gemini, and forms save to Convex. Old projects are not touched.

## Troubleshooting

| Problem | Fix |
|---|---|
| `doctor` says no image route | Set `OPENAI_API_KEY`, or `npm i -g @openai/codex` and `codex login` |
| "Organization must be verified" from OpenAI | platform.openai.com → Settings → Organization → Verify, then wait up to 15 minutes |
| The form says "not connected" | Run `npx convex dev` in the project folder, then restart `npm run dev` |
| `netlify deploy` asks questions | First time only: choose "Create & configure a new project" |
| Lighthouse can't run | Install Chrome or Edge; screenshots still work |

<p align="center"><a href="https://bestguy.ai">bestguy.ai</a> · Guy Aga © 2026</p>

---

Made by Guy Aga for **Sparta by Guyaga**, the Hebrew-first AI club at https://guyaga.club. Members get the step-by-step video for this skill, the courses, hourly AI news and the community.
