# Direction prototypes (gate 2)

Each direction is a **live front page**, not a picture of a hero: the full first experience from the first screen,
through the scroll story, to the call to action, working on desktop and phone. The user judges motion and interaction,
so it has to move.

## Folder
```
proto/
  common.css            brand tokens shared by the three (colours, fonts, the CTA, nav, footer)
  vendor/               gsap.min.js, ScrollTrigger.min.js, lenis.min.js, three.module.js + three.core.js (copied from npm, no CDN at runtime)
  assets/               generated pictures as WebP (1536 and 768 wide), the real logo
  a-<name>/index.html   one self-contained page per direction
  b-<name>/index.html
  c-<name>/index.html
```
Get the libraries once: `npm i gsap lenis three` in a scratch folder, then copy `node_modules/gsap/dist/{gsap,ScrollTrigger}.min.js`,
`node_modules/lenis/dist/lenis.min.js`, `node_modules/three/build/{three.module.js,three.core.js}` into `proto/vendor/`.
Plain HTML + CSS + JS; no build step, so each prototype opens from the local server.

## Three different concepts, three different interactions
Write each as "The page behaves like ___, because ___", then give it its **own interaction model**. If two share the model, change one.
| Model | What moves it | Typical tools |
|---|---|---|
| Pinned story | vertical scroll scrubs one stage that changes inside | GSAP ScrollTrigger `pin` + `scrub`, clip-path wipes |
| Horizontal / timeline | scroll moves content sideways under a fixed marker | ScrollTrigger `onUpdate`, transforms |
| 3D object | scroll turns or unfolds a WebGL object; drag to spin | three.js, a small shader, raycast hover |
| Cursor as a tool | the pointer reveals, lights or changes what is under it | CSS masks with custom properties, pointer events |
| Video scrubbing | scroll plays a clip frame by frame | `<video>` currentTime or an image sequence |
| Kinetic type | the words themselves are the scene | split letters, staggered transforms |
Borrow from `plan/references.md` and name the reference in the direction sentence.

## Every prototype must have
- The real brand: logo file, palette, fonts (Hebrew face first), voice. Real copy from the plan; unknown facts as neutral wording, never invented.
- First screen → the story (the offer's steps or proof) → price or cost honesty → the one action → a waitlist or form stub → footer.
- Smooth scroll (Lenis) wired to ScrollTrigger: `lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000))`.
- Hebrew: `<html lang="he" dir="rtl">`, timelines and wipes run right to left, numbers and Latin names in `<bdi>`.
- Phone: designed at 390 px (fewer objects, lower pixel ratio for WebGL, touch instead of hover: tap to reveal, drag with `touch-action: pan-y`).
- `prefers-reduced-motion`: no smooth scroll, no idle animation, content still readable.
- A small "PROTOTYPE A · NAME" tag and an "images: AI-made" note.
- No console errors (the capture script lists them).

## Pictures
One shared story world for all three keeps the comparison fair. With GPT Image 2.5 (`directions.mjs`, `"quality": "medium"`, `1536x1024`, about 1-2 cents each):
1. Make one anchor still. 2. Make the rest with the anchor as `ref` (same person, same grade). 3. If the idea needs it, make variants from each still as `ref`
(e.g. a storyboard sketch of the exact same frame, so a wipe from sketch to shot lines up). Convert to WebP at 1536 and 768.
Video only when the idea needs real motion and it is cheap; otherwise motion comes from code.

## Capture for a quick judgement
```bash
node $SKILL/scripts/capture.mjs proto --out plan/captures --serve
```
For each `<id>`: `-scroll.mp4` (desktop 1440x900 scroll recording with a little cursor play), `-phone.png` (first screen at 390),
`-full.jpg` and `-phone-full.jpg` (stitched screen by screen, so pinned scenes show as visitors see them), and the console errors.
`--serve` keeps `http://localhost:4321/<id>/` running so the user can try them. Look at every capture yourself before showing them:
text over images readable, nothing overlapping, phone not scrolling sideways. Fix and capture again.
