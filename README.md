<p align="center">
  <img src="cover.jpg" alt="Landing Page Builder" width="100%">
</p>

<h1 align="center">Landing Page Builder</h1>
<p align="center">A Claude Code skill by <a href="https://bestguy.ai">Guy Aga</a> · part of the web pack</p>

**What it makes:** a real landing page, built with you step by step. Claude plans the brand, audience, copy and feel with you, shows **3 visual directions** as images (GPT Image 2.5) for you to pick, designs the other sections in that direction, then builds it in **React + Vite** with a **Convex** backend for the form (and sign-in or data if you need them). It checks the page at desktop and phone width with screenshots and Lighthouse, puts it on a **Netlify draft URL**, and goes live only when you say yes. English or Hebrew (right to left), SEO and `llms.txt` included.

**What you need:**
| | Cost | How |
|---|---|---|
| Claude Code, Node 20+, Git | free | nodejs.org, git-scm.com |
| Images for the directions: an **OpenAI API key** *or* **Codex CLI** on a ChatGPT plan | about 5 cents per direction image (about 15 cents for 3), or $0 on your ChatGPT plan | `OPENAI_API_KEY` from platform.openai.com/api-keys (organization verified) · or `npm i -g @openai/codex` then `codex login` |
| **Netlify** account (hosting) | free tier | `npm i -g netlify-cli` then `netlify login` (browser) |
| **Convex** account (forms, sign-in, data) | free tier | `npx convex dev` inside the project (browser sign-in on first run) |
| Optional: the `brand-kit` skill | free | reuses your colours, fonts and logo |
| Optional: Chrome or Edge | free | for the Lighthouse check |

The skill never buys or connects a domain. Your page lives on `<name>.netlify.app` until you decide otherwise.

**Install** — paste into Claude Code:
```
Install the landing-page-builder skill from https://github.com/guyaga/10d10s-day10-landing-page: clone it to ~/.claude/skills/landing-page-builder (or "git pull" there if it exists), then run "node scripts/doctor.mjs" in that folder and walk me through anything it marks, one step at a time, in plain words. Don't deploy anything.
```

**First requests to try:**
- "Build me a landing page for my pottery workshop. People come from Instagram, the goal is to book a trial class."
- "Use my brand kit and make a waitlist page for our app, in Hebrew."
- "Show me 3 directions for a page for my coaching business before building anything."
- "Take the page live." (only after you have seen the draft)

---

## How it works: four steps, four approvals

| Step | What Claude does | What you do |
|---|---|---|
| **1. Plan** | Reads your brand kit or site, asks what's missing in one message, writes the sections and real copy, proposes palette, fonts and feel (`plan/board.html` shows it all on one page) | Approve or change |
| **2. Three directions** | Writes three different ideas ("the page behaves like ___") and generates the first screen of each with GPT Image 2.5 | Pick one, or mix |
| **3. Sections** | Designs the other sections and the phone screen in the chosen direction, with UX notes (states, interactions, phone layout) | Approve per section |
| **4. Build** | React + Vite page, Convex form that really saves, SEO + `llms.txt`, screenshots at 1440 and 390, Lighthouse scores, a Netlify **draft** URL | Look, then say "go live" |

Nothing goes live, and no production data is touched, without your yes.

## The tools inside

| Path | What it is |
|---|---|
| `SKILL.md` | The workflow Claude follows |
| `scripts/doctor.mjs` | Checks Node, Git, the image route, brand-kit, Convex and Netlify logins, Playwright and Lighthouse, and prints the next step |
| `scripts/directions.mjs` | Makes the direction / section images in parallel (`--dry-run` shows prompts and cost, `--codex` uses your ChatGPT plan) |
| `scripts/board.mjs` | Turns the plan into one approval page |
| `scripts/new-project.mjs` | Starts a project from `template/` |
| `scripts/check.mjs` | Screenshots at 1440 and 390, Lighthouse on phone settings, SEO basics |
| `template/` | React + Vite starter: SEO head, `llms.txt`, robots, sitemap, Netlify config, Convex `leads` table and a form with sending / success / error states |
| `references/` | Design rules, the 4 style presets, SEO and llms.txt, the directions file format, Convex and Netlify steps |

## Style presets

Four starting points from the first version are still here (`references/presets.md`): **Organic Tech**, **Midnight Luxe**, **Brutalist Signal**, **Vapor Clinic**. They seed a direction; your brand kit wins when you have one.

## Upgrading from the first version

`git pull` in `~/.claude/skills/landing-page-builder`. The old one-shot build is replaced by the four-step flow; images now come from GPT Image 2.5 (or Codex) instead of Gemini, and forms save to Convex. Old projects are not touched.

## Troubleshooting

| Problem | Fix |
|---|---|
| `doctor` says no image route | Set `OPENAI_API_KEY`, or `npm i -g @openai/codex` and `codex login` |
| "Organization must be verified" from OpenAI | platform.openai.com → Settings → Organization → Verify, then wait up to 15 minutes |
| The form says "not connected" | Run `npx convex dev` in the project folder, then restart `npm run dev` |
| `netlify deploy` asks questions | First time only: choose "Create & configure a new project" |
| Lighthouse can't run | Install Chrome or Edge; screenshots still work |

<p align="center"><a href="https://bestguy.ai">bestguy.ai</a> · Guy Aga © 2026</p>
