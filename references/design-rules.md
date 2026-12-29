# Design rules

A page looks generic when nothing on it could only belong to this client. Start from one idea found in the subject; every choice follows from it.

## 1. Find the idea first
1. **What is it, physically?** Material, tools, place, movement, sound, paperwork.
2. **What do only they have?** A process, a real number, a person, an odd rule, an old sign.
3. **The sentence:** "The page behaves like ___, because ___." If a competitor could use the same sentence, look again.

Look at current award-winning sites (awwwards.com, sites of the month) and at the client's world off the web (packaging, signs, manuals, maps). Take the reasoning, never the look.

## 2. Then choose
- **Type does most of the work.** One face with character for the big words, one quiet face for reading. Try three before deciding. Check the licence and the Hebrew cut if the page is Hebrew; for Hebrew choose the Hebrew face first.
- **Sizes with intent:** very large or properly small. Body 16-20 px, lines of 45-75 characters.
- **Colour from the subject.** Sample it from a real photo or material. Two or three colours in unequal amounts: one owns the page, one is rare. Text contrast at least 4.5:1.
- **Pictures are evidence.** The real thing, large, cropped with nerve. No photos? Ask, or make them with GPT Image and label them as made. No stock smiles.
- **Layout from the content.** Rank what the page must say and give the first thing far more room than the second. Each section gets the shape its content needs.
- **Words:** plain and specific. Real numbers only.
- **Motion explains or stays out.** One memorable movement that belongs to the idea, then hover, focus and press states. Nothing loops for decoration. Respect `prefers-reduced-motion`.

## 3. What gives AI away (avoid by default)
- centred headline, grey line under it, two buttons, then three or four equal icon cards
- a small capitals label above every heading; numbered 01/02/03 sections that aren't steps
- cream page + dark serif + rust accent; near-black page + one neon accent; purple-blue gradients, glass panels, glowing edges
- one italic or coloured word in every headline; monospace for a "technical" feel
- every corner equally round, every block a bordered card, bento grids by default
- everything fading up on scroll; pulsing "live" dots, fake terminals, ticking counters
- "Elevate", "seamless", "unlock", "not just X but Y", round invented numbers
- the same spacing everywhere, so nothing is important

Each is fine when the subject asks for it. Swapping a font does not fix a generic page; go back to the idea.

## 4. Craft details that make it feel expensive
- Generous section spacing (96-160 px desktop, 56-80 px phone); tight groups inside.
- Soft, wide shadows or none; hairline borders at low opacity rather than grey 1 px lines.
- Buttons: real `<button>`/`<a>`, clear pressed state (`scale(0.98)`), a custom easing (for example `cubic-bezier(0.32, 0.72, 0, 1)`), never `linear`.
- Navigation: either a quiet bar or a floating pill; on phone a full-screen menu with a clear close.
- Images: set width and height (no layout jump), `loading="lazy"` below the fold, WebP/AVIF, `srcset` for phone.
- Animate only `transform` and `opacity`. `backdrop-filter` only on fixed elements. Use `100dvh`, not `100vh`.
- Grain or noise only on a fixed, `pointer-events: none` layer.

## 5. UX rules
- One primary action per screen; the same wording everywhere ("Book a call" stays "Book a call").
- Forms: labels above fields, the fewest fields that work, input types (`email`, `tel`), inline errors in words, a disabled "sending" state, a success state that says what happens next, and keyboard-only use.
- Focus visible on every control. Touch targets at least 44 px. Nothing scrolls sideways at 360 px.
- Empty, loading, error and very long text are part of the design.
- Phone first: the 390 px layout is designed, not squeezed.
- Hebrew: RTL mirrors the layout; arrows and progress point left; numbers, prices and Latin names stay LTR inside `<bdi>`.

## 6. Judge the real screen (after every build)
Screenshots at 1440 and 390, side by side with the chosen direction:
1. Cover the logo. Can you still tell who this is?
2. What do you see first, second, third? Is that the right order?
3. What would you remember tomorrow? If nothing, the idea isn't visible yet.
4. Which parts are there only because pages usually have them? Remove them.
5. Which item in §3 does it match? Fix it.

Do at least one round of changes after looking. The first build is a draft.
