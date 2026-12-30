# Research: award-winning sites before the directions

Do this before writing the three directions. The goal is to raise the bar to Awwwards / FWA / CSSDA level and to borrow
**techniques and reasoning**, never a look.

## 1. Pull the current winners (Firecrawl CLI first)
```bash
mkdir -p plan/research
firecrawl scrape "https://www.awwwards.com/websites/sites_of_the_day/" --format markdown -o plan/research/sotd.md
grep -oE 'awwwards.com/sites/[a-z0-9-]+' plan/research/sotd.md | sort -u      # the list of winners
```
Other good lists: `https://www.awwwards.com/websites/` with a category (`/websites/storytelling/`, `/websites/3d/`, `/websites/animation/`,
`/websites/<industry>/`), `https://thefwa.com/`, `https://www.cssdesignawards.com/`.
API fallback (no CLI): `curl -s https://api.firecrawl.dev/v2/scrape -H "Authorization: Bearer $FIRECRAWL_API_KEY" -H "Content-Type: application/json" -d '{"url":"<url>","formats":["markdown"]}'`.
No Firecrawl at all: fetch the pages yourself; it is slower but works.

## 2. Pick 6-10 that fit the subject
Prefer winners from the last 3 months that share something with the client: the industry, the medium (film, product, food, data),
or the story shape (a process, a journey, a catalogue). Scrape each one's Awwwards page (about 1 credit each):
```bash
for s in site-a site-b site-c; do firecrawl scrape "https://www.awwwards.com/sites/$s" --format markdown --only-main-content -o plan/research/$s.md & done; wait
grep -m1 -oE 'Visit Site\]\(https?://[^)]+' plan/research/*.md          # the live URLs
grep -h -oE '\*\*\[(GSAP|WebGL|Three.js|Lenis|Webflow|Framer|Next.js|React|Vue.js)\]' plan/research/<site>.md | sort -u
grep -h -A1 'inspiration/' plan/research/<site>.md | head                # Awwwards' named "elements", e.g. "Story Timeline"
```
Optional: `firecrawl scrape <live url> --format screenshot` for 2-3 of them, to see the first screen.

## 3. Write `plan/references.md`
One table row per reference: site, award and date, tags and stack, **the one technique worth borrowing**, and which direction uses it.
Technique vocabulary: scroll-driven storytelling, pinned (sticky) scenes, scrubbed timelines, image or video scrubbing,
WebGL / three.js objects, shader transitions, kinetic type (split letters), cursor reveal or cursor as a tool, drag interaction,
horizontal scroll, page transitions, microinteractions on every control.
End with "what each direction takes" (2-3 lines). Say what you did not verify (e.g. you read the award page, not the site's code).

Cost: a few Firecrawl credits (free tier is enough). Tell the user the count.
