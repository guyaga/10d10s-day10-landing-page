# SEO and llms.txt

Apply to every page. The template already has the head tags, `robots.txt`, `sitemap.xml` and `llms.txt`: fill them in, don't leave placeholders.

### HTML Head
```html
<title>[Brand] — [One-line purpose with keywords]</title>
<meta name="description" content="[2 sentences: what + why + CTA]" />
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

### JSON-LD structured data
Put it in `index.html` (static, so crawlers see it without JavaScript):
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "[Brand]",
  "description": "[Purpose]",
  "url": "[URL]"
}
</script>
```
Use `LocalBusiness`, `Product`, `Event`, `Course` or `Person` when it fits. Never add ratings that aren't real.

---

## llms.txt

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

## More head tags
```html
<html lang="en">                      <!-- lang="he" dir="rtl" for Hebrew -->
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta property="og:image" content="https://<site>/og.jpg" />   <!-- 1200x630 -->
<meta property="og:locale" content="en_US" />                  <!-- he_IL -->
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<meta name="theme-color" content="#111111" />
```
Skip `meta keywords` (search engines ignore it).

## Pages that are mostly JavaScript
A Vite React page renders in the browser. Keep the title, description, Open Graph tags, JSON-LD and a short `<noscript>` summary in `index.html`, so crawlers and link previews work without JavaScript. For a multi-page site, pre-render each route (for example `vite-react-ssg`) or use Astro.

## robots.txt and sitemap.xml
`public/robots.txt`: `User-agent: *`, `Allow: /`, `Sitemap: https://<site>/sitemap.xml`.
`public/sitemap.xml`: one `<url>` per page with the final address. Update both when the address changes (draft → live).

## Check
`scripts/check.mjs` runs Lighthouse (SEO, accessibility, performance, best practices, phone settings) and lists missing basics: title, description, canonical, og:image, one h1, lang, llms.txt, robots.txt. Target SEO 100.
