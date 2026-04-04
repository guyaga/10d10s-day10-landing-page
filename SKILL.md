---
name: landing-page-builder
description: Build and deploy premium cinematic landing pages with React + Vite + Tailwind + GSAP. 4 aesthetic presets (Organic Tech, Midnight Luxe, Brutalist Signal, Vapor Clinic), interactive card patterns, scroll-triggered animations, SEO optimization, LLM readability (llms.txt), and one-command Netlify deploy. Use when the user wants to build a landing page, create a website, make a portfolio, build a product page, or deploy a site.
allowed-tools: Read, Write, Edit, Bash, Glob
---

# Landing Page Builder (React + Vite + Tailwind + GSAP)

Build cinematic, premium landing pages and deploy them live — all from Claude Code.

> "Do not build a website; build a digital instrument. Every scroll should feel intentional, every animation should feel weighted and professional. Eradicate all generic AI patterns."

---

## Quick Start — 4 Questions, Then Build

When the user asks to build a landing page, ask exactly these 4 questions, then build:

1. **"What's the brand name and one-line purpose?"** — e.g., "Nura Health — precision longevity medicine"
2. **"Pick an aesthetic direction"** — one of the 4 presets below
3. **"What are your 3 key value propositions?"** — brief phrases for the Features section
4. **"What should visitors do?"** — the primary CTA, e.g., "Book a consultation"

After answers, build the full site. No over-discussion.

---

## Aesthetic Presets

### Preset A — "Organic Tech" (Clinical Boutique)
- **Identity:** Biological research lab meets luxury magazine
- **Palette:** Moss `#2E4036` (Primary), Clay `#CC5833` (Accent), Cream `#F2F0E9` (BG), Charcoal `#1A1A1A` (Text)
- **Typography:** Headings: "Plus Jakarta Sans" + "Outfit". Drama: "Cormorant Garamond" Italic. Data: "IBM Plex Mono"
- **Image Mood:** dark forest, organic textures, moss, ferns, laboratory

### Preset B — "Midnight Luxe" (Dark Editorial)
- **Identity:** Private members' club meets high-end watchmaker
- **Palette:** Obsidian `#0D0D12` (Primary), Champagne `#C9A84C` (Accent), Ivory `#FAF8F5` (BG), Slate `#2A2A35` (Text)
- **Typography:** Headings: "Inter". Drama: "Playfair Display" Italic. Data: "JetBrains Mono"
- **Image Mood:** dark marble, gold accents, architectural shadows

### Preset C — "Brutalist Signal" (Raw Precision)
- **Identity:** Control room for the future — pure information density
- **Palette:** Paper `#E8E4DD` (Primary), Signal Red `#E63B2E` (Accent), Off-white `#F5F3EE` (BG), Black `#111111` (Text)
- **Typography:** Headings: "Space Grotesk". Drama: "DM Serif Display" Italic. Data: "Space Mono"
- **Image Mood:** concrete, brutalist architecture, raw materials, industrial

### Preset D — "Vapor Clinic" (Neon Biotech)
- **Identity:** Genome sequencing lab inside a Tokyo nightclub
- **Palette:** Deep Void `#0A0A14` (Primary), Plasma `#7B61FF` (Accent), Ghost `#F0EFF4` (BG), Graphite `#18181B` (Text)
- **Typography:** Headings: "Sora". Drama: "Instrument Serif" Italic. Data: "Fira Code"
- **Image Mood:** bioluminescence, dark water, neon reflections

### Custom Palette
If the user has a brand profile (from Day 6) or specific colors, create a custom preset from their values. Same rules apply.

---

## Fixed Design System (EVERY page must follow these)

### Visual Texture
- Global CSS noise overlay: inline SVG `<feTurbulence>` filter at 0.05 opacity
- `rounded-[2rem]` to `rounded-[3rem]` radius system — no sharp corners

### Micro-Interactions
- Buttons: `scale(1.03)` on hover with `cubic-bezier(0.25, 0.46, 0.45, 0.94)`
- Buttons: `overflow-hidden` with sliding background `<span>` layer
- Links: `translateY(-1px)` lift on hover
- Custom easing everywhere — NEVER use linear or ease-in-out

### Animation (GSAP)
- Use `gsap.context()` in `useEffect`, return `ctx.revert()` for cleanup
- Default easing: `power3.out` for entrances, `power2.inOut` for morphs
- Stagger: `0.08` for text, `0.15` for cards

### Anti-Generic Rules
- NEVER use Inter (except Preset B where it fits the identity)
- NEVER use pure black (#000) — use near-blacks from the preset
- NEVER use neon glows or outer box-shadow
- NEVER use 3-column equal card grids — vary widths
- NEVER use stock placeholder text — generate real copy from the brand
- NEVER skip animations — every section must have scroll-triggered entrance

---

## Component Architecture

### A. NAVBAR — "The Floating Island"
Fixed pill-shaped container, horizontally centered. Morphs on scroll: transparent at top → blurred glass when scrolled.
- Contains: Brand name (text), 3-4 nav links, accent CTA button
- Mobile: collapse to brand name + CTA only

### B. HERO — "The Opening Shot"
- `100dvh` height. Full-bleed background image with gradient overlay
- Content pushed to bottom-left third
- Large scale typography: bold sans heading + massive serif italic drama word
- GSAP staggered fade-up entrance
- CTA button below headline

### C. FEATURES — "Interactive Functional Artifacts"
Three cards from the user's 3 value propositions. Each must feel like a software micro-UI:

**Card 1 — "Diagnostic Shuffler":** 3 overlapping cards cycling vertically every 3s with spring-bounce transition

**Card 2 — "Telemetry Typewriter":** Monospace live-text feed typing messages character-by-character with blinking cursor

**Card 3 — "Cursor Protocol Scheduler":** Weekly grid with animated SVG cursor clicking and activating days

All cards: preset background, subtle border, `rounded-[2rem]`, heading + descriptor.

### D. PHILOSOPHY — "The Manifesto"
- Dark background, parallaxing texture image at low opacity
- Two contrasting statements: common approach vs. differentiated approach
- Word-by-word GSAP reveal on scroll

### E. PROTOCOL — "Sticky Stacking Archive"
3 full-screen cards stacking on scroll with GSAP ScrollTrigger pin.
- Cards underneath scale to 0.9, blur 20px, fade to 0.5
- Each card has a unique canvas/SVG animation (rotating motif, scanning laser, pulsing waveform)

### F. PRICING / CTA
Three-tier pricing OR a single large "Get Started" CTA section.
- Middle card pops (accent background, larger scale)

### G. FOOTER
- Dark background, `rounded-t-[4rem]`
- Grid: brand + tagline, nav columns, legal
- "System Operational" status indicator with pulsing dot

---

## Providing Context for Better Pages

| What to Provide | Result |
|----------------|--------|
| **Brand profile** (Day 6) | Exact colors, fonts, logo, tone |
| **Your photo** | Professional hero or about section |
| **Existing content** | Real copy instead of generated text |
| **Competitor URLs** | Style reference to match/exceed |
| **Real data/metrics** | AI can't invent your real numbers |
| **Logo file (PNG)** | Placed in nav and footer |

> **Important:** If the page needs real data (revenue, users, metrics), provide it. AI-generated numbers are fabricated.

---

## SEO Optimization (Auto-apply to every page)

### HTML Head
```html
<title>[Brand] — [One-line purpose with keywords]</title>
<meta name="description" content="[2 sentences: what + why + CTA]" />
<meta name="keywords" content="[5-8 relevant keywords]" />
<link rel="canonical" href="[full URL]" />

<!-- Open Graph -->
<meta property="og:type" content="website" />
<meta property="og:title" content="[same as title]" />
<meta property="og:description" content="[same as description]" />
<meta property="og:url" content="[full URL]" />

<!-- Twitter -->
<meta name="twitter:card" content="summary_large_image" />

<meta name="robots" content="index, follow" />
```

### Semantic HTML
- Use `<header>`, `<main>`, `<footer>`, `<section>`, `<article>`, `<nav>`, `<blockquote>`, `<cite>`
- Every `<section>` gets `aria-labelledby` pointing to its `<h2>`
- Clean heading hierarchy: one `<h1>`, then `<h2>` per section, `<h3>` for sub-items
- Skip-to-content link for accessibility
- `alt` text on all images (descriptive, not "image")
- `loading="lazy"` on below-fold images

### JSON-LD Structured Data
Add to App.jsx:
```jsx
const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness", // or "Organization", "Product", "Person"
  "name": "[Brand]",
  "description": "[Purpose]",
  "url": "[URL]",
  // ... services, contact, ratings
}
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }} />
```

---

## LLM Readability (llms.txt)

Create `public/llms.txt` — a plain-text summary of the site for AI crawlers:

```
# [Brand Name]

> [One-line purpose]

## About
[2-3 sentences about the business]

## Services
- [Service 1]: [description]
- [Service 2]: [description]

## Contact
- Email: [email]
- Location: [city]
- Website: [URL]
```

This file helps ChatGPT, Claude, Perplexity, and other AI models understand and reference the site accurately.

---

## Setup & Deploy (Beginner Guide)

### What You Need (Plain English)

| Term | What It Means |
|------|---------------|
| **Node.js** | A program that runs JavaScript on your computer (not just in browsers). Download from nodejs.org |
| **npm** | Comes with Node.js. It installs packages (like app stores for code) |
| **Vite** | The tool that builds your website files. Makes development fast |
| **React** | A library for building user interfaces. Your page is made of React "components" |
| **Tailwind CSS** | A way to style your page using class names instead of writing CSS files |
| **GSAP** | The animation library. Makes things move smoothly |
| **Netlify** | A free hosting service. Puts your site on the internet with a URL |
| **Terminal** | The text-based command line on your computer (PowerShell on Windows, Terminal on Mac) |

### Step 1: Install Node.js (if you don't have it)

Go to [nodejs.org](https://nodejs.org) and download the LTS version. Install it like any app.

Verify:
```bash
node --version   # Should show v20+ 
npm --version    # Should show 10+
```

### Step 2: Create the Project

Claude Code does this for you when you say "build me a landing page." But here's what happens:

```bash
npm create vite@latest my-site -- --template react
cd my-site
npm install
npm install -D tailwindcss@3 postcss autoprefixer
npm install gsap
npx tailwindcss init -p
```

### Step 3: Install Netlify CLI (one time)

```bash
npm install -g netlify-cli
netlify login
```

This opens your browser to sign in to Netlify. Free account is enough.

### Step 4: Deploy

After Claude builds the site:

```bash
npm run build        # Creates the dist/ folder with your site
netlify deploy --prod --dir=dist
```

First time: it asks you to create a new site. Say yes. Pick a name.

**That's it.** You get a URL like `https://your-site.netlify.app`.

### Step 5: Custom Domain (Optional)

If you own a domain (like mybrand.com):
```bash
netlify domains:add mybrand.com
```
Then update your domain's DNS settings to point to Netlify. Netlify's dashboard guides you through this.

---

## Generate Images with nano-banano-pro (Day 1)

Use the brand's preset colors in the prompt:

```
Generate a hero image for my [brand] landing page.
Style: [preset identity description]
Colors ONLY: [preset palette hex codes]
Mood: [preset imageMood keywords]
16:9 aspect ratio, 2K resolution. No text on the image.
```

Also generate:
- Section accent images (about, features)
- CTA background image
- OG share image (16:9, brand name + tagline for social previews)

---

## Integration with Previous Skills

| Day | How It Connects |
|-----|----------------|
| **Day 1** | Generate hero + section images on-brand |
| **Day 4** | Add narrated walkthrough video |
| **Day 5** | Generate product demo video to embed |
| **Day 6** | Pull brand profile for instant design consistency |
| **Day 7** | Create social media posts promoting the launched page |
| **Day 9** | Create a matching pitch deck |

---

## Quality Checklist (Before Deploying)

### Design
- [ ] Not using generic fonts (Inter/Roboto/Arial — unless Preset B)
- [ ] No 3-column equal card grid
- [ ] Noise overlay present (0.05 opacity)
- [ ] Rounded corners everywhere (2rem+)
- [ ] Custom easing on all transitions
- [ ] Animations on every section (GSAP ScrollTrigger)
- [ ] Mobile responsive (test at 390px)

### SEO
- [ ] Title tag with keywords
- [ ] Meta description (2 sentences + CTA)
- [ ] Open Graph tags
- [ ] Canonical URL
- [ ] JSON-LD structured data
- [ ] All images have descriptive alt text
- [ ] Clean heading hierarchy (h1 → h2 → h3)

### LLM Readability
- [ ] `llms.txt` in public/ folder
- [ ] Semantic HTML (`<main>`, `<section>`, `<article>`)
- [ ] `aria-labelledby` on sections
- [ ] Skip-to-content link

### Accessibility
- [ ] Focus-visible rings on interactive elements
- [ ] `aria-label` on icon-only links
- [ ] Color contrast passes WCAG AA
- [ ] `loading="lazy"` on below-fold images

### Deployment
- [ ] `npm run build` succeeds with no errors
- [ ] `netlify deploy --prod --dir=dist` returns a live URL
- [ ] Site loads correctly on mobile
- [ ] All images load (no broken references)
