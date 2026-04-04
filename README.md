<p align="center">
  <img src="cover.jpg" alt="Landing Page Builder — Build & Deploy" width="100%">
</p>

<h1 align="center">Day 10 — Build & Deploy Landing Pages</h1>
<p align="center">
  <strong>10 Days 10 Skills</strong> · Claude Code Course by <a href="https://bestguy.ai">Guy Aga</a>
</p>
<p align="center">
  <img src="https://img.shields.io/badge/Stack-React%20+%20Vite%20+%20Tailwind%20+%20GSAP-E63B2E?style=flat-square" alt="Stack">
  <img src="https://img.shields.io/badge/Deploy-Netlify-111111?style=flat-square" alt="Netlify">
  <img src="https://img.shields.io/badge/Level-Beginner-E8E4DD?style=flat-square&labelColor=111111" alt="Beginner">
</p>

---

## What is This?

The grand finale. This skill takes everything you learned in Days 1-9 and puts it together: **build a professional landing page and deploy it live** — all from Claude Code.

Tell Claude your brand name, pick a style, and describe what you do. You get a cinematic, animated, SEO-optimized landing page with a live URL.

### What You Get

| Feature | Detail |
|---------|--------|
| **4 aesthetic presets** | Organic Tech, Midnight Luxe, Brutalist Signal, Vapor Clinic |
| **Cinematic animations** | GSAP scroll-triggered reveals, sticky stacking cards, parallax |
| **Interactive elements** | Shuffler cards, typewriter feeds, animated cursors |
| **SEO optimized** | Meta tags, Open Graph, JSON-LD structured data |
| **LLM readable** | `llms.txt` for AI discovery (ChatGPT, Perplexity, etc.) |
| **One-command deploy** | `netlify deploy --prod --dir=dist` — live in seconds |
| **AI-generated images** | Hero and section visuals with Gemini (Day 1 skill) |

---

## Quick Start

Open Claude Code and say:

```
Build me a landing page for [your brand/business]. 
I want the [preset name] style.
My 3 key offerings are: [offering 1], [offering 2], [offering 3].
The main CTA should be: [what visitors should do].
Deploy it to Netlify.
```

That's it. Claude handles the rest.

---

## Prerequisites

- [ ] **Claude Code** (Pro or Max subscription)
- [ ] **Node.js 20+** ([nodejs.org](https://nodejs.org))
- [ ] **Netlify account** (free — [netlify.com](https://netlify.com))
- [ ] **Gemini API Key** (Day 1 — for image generation)

### Jargon Buster

| Term | Plain English |
|------|---------------|
| **Node.js** | A program that runs JavaScript on your computer |
| **npm** | Installs code packages. Comes with Node.js |
| **Vite** | Builds your website files. Makes development fast |
| **React** | A way to build web pages from reusable pieces |
| **Tailwind** | Style your page using class names, not CSS files |
| **GSAP** | Makes things animate smoothly on scroll |
| **Netlify** | Free hosting. Puts your site on the internet |
| **Deploy** | Upload your built site so anyone can visit it |
| **Terminal** | The text command line (PowerShell on Windows, Terminal on Mac) |

---

## Setup (One Time)

### Step 1: Install Node.js

Download from [nodejs.org](https://nodejs.org) (LTS version). Install like any app.

### Step 2: Install Netlify CLI

```bash
npm install -g netlify-cli
netlify login
```

This opens your browser. Sign up / sign in. Free is enough.

### Step 3: Install the Skill

```
Install the landing-page-builder skill from https://github.com/guyaga/10d10s-day10-landing-page and help me set up Node.js and Netlify CLI for building and deploying landing pages.
```

---

## 4 Aesthetic Presets

| Preset | Feel | Best For |
|--------|------|----------|
| **A: Organic Tech** | Research lab meets luxury magazine | Health, biotech, wellness |
| **B: Midnight Luxe** | Private club meets watchmaker | Finance, luxury, exclusive |
| **C: Brutalist Signal** | Control room, raw precision | Tech, AI, consulting |
| **D: Vapor Clinic** | Genome lab meets Tokyo nightclub | SaaS, crypto, innovation |

Or bring your own brand colors from Day 6.

---

## What Claude Builds

| Section | What It Does |
|---------|-------------|
| **Floating Navbar** | Glass pill nav that morphs on scroll |
| **Cinematic Hero** | Full-screen with gradient overlay, animated text |
| **Interactive Features** | 3 micro-UI cards with live animations |
| **Philosophy** | Manifesto section with word-by-word reveal |
| **Sticky Protocol** | 3 stacking cards with scroll-pin animations |
| **Pricing / CTA** | Conversion-focused call to action |
| **Footer** | System status indicator, nav grid |

Plus: SEO meta tags, JSON-LD schema, `llms.txt` for AI discovery, semantic HTML, accessibility.

---

## Deploy to Netlify

After Claude builds the site:

```bash
npm run build
netlify deploy --prod --dir=dist
```

First time: pick "Create a new site". Choose a name.

**Done.** You get a URL like `https://your-brand.netlify.app`.

### Custom Domain

If you own a domain:
```bash
netlify domains:add yourdomain.com
```
Netlify guides you through DNS setup.

---

## Uses All Previous Skills

| Day | Integration |
|-----|------------|
| **1** | Generate hero + section images on-brand |
| **4** | Add narrated video walkthrough |
| **5** | Embed AI-generated product demo video |
| **6** | Pull brand profile for instant design |
| **7** | Create social media posts promoting the page |
| **9** | Create a matching pitch deck |

---

## Links

- [Netlify — Sign Up](https://netlify.com)
- [Node.js — Download](https://nodejs.org)
- [Course Page — bestguy.ai](https://bestguy.ai/course/10-days-10-skills)
- [HTML Skill Guide (Hebrew)](https://bestguy.ai/course/guides/day10-landing-page.html)

---

<p align="center">
  <strong>10 Days 10 Skills</strong> — Claude Code Course<br>
  <a href="https://bestguy.ai">bestguy.ai</a> · Guy Aga &copy; 2026
</p>
