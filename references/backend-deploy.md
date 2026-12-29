# Backend (Convex) and hosting (Netlify)

Front end on Netlify, everything that stores data on Convex. Both have free tiers that fit a landing page.

## Convex: forms, sign-in, data

**Install and log in (CLI, browser):** inside the project, `npm install convex`, then `npx convex dev`. The first run opens the browser to sign in (GitHub or Google), creates a project and a **dev** deployment, writes `CONVEX_DEPLOYMENT` and `VITE_CONVEX_URL` to `.env.local`, and keeps syncing the `convex/` folder while it runs. Stop it with Ctrl+C. `npx convex dev --once` syncs once and exits.

**No-browser fallback:** create a deploy key in the Convex dashboard (Project → Settings → Deploy keys) and set `CONVEX_DEPLOY_KEY` in the shell or in Netlify's environment variables.

**The template's lead form** (`template/convex/`):
- `schema.ts` — a `leads` table (name, email, phone?, message?, source, createdAt) with an index by email.
- `leads.ts` — `submit` mutation: validates, trims, rejects obvious junk, stores the lead; `count` query for a quick check.
- `src/LeadForm.jsx` — uses `useMutation(api.leads.submit)`, shows sending / success / error, and says clearly if the backend is not connected yet (no `VITE_CONVEX_URL`).
See the leads: Convex dashboard → Data → `leads`, or `npx convex data leads`.

**Email on a new lead (optional):** an action that calls an email API (Resend, Postmark). Keep the key in Convex: `npx convex env set RESEND_API_KEY ...`. Never put it in a `VITE_` variable.

**Sign-in (only if the brief needs members or an admin page):** Convex Auth (`npm install @convex-dev/auth @auth/core`, then `npx @convex-dev/auth` to set it up) with magic link or password. A simple admin view of the leads can sit behind it.

**Production:** `npx convex deploy` pushes to the **production** deployment. Ask the user first, and say which deployment it goes to. Netlify builds can run it with a production deploy key: build command `npx convex deploy --cmd "npm run build"`.

Never run `convex import --replace`, `convex env remove` or anything that deletes data without the user's yes.

## Netlify: the front end

**Install and log in (CLI, browser):** `npm i -g netlify-cli`, then `netlify login` (opens the browser). `netlify status` shows who is logged in and which site the folder is linked to.

**No-browser fallback:** a personal access token from Netlify (User settings → Applications) in `NETLIFY_AUTH_TOKEN`.

**Draft first:**
```bash
npm run build
netlify deploy --dir=dist            # first run: create or link a site; prints a draft URL
```
The draft URL (`https://<id>--<site>.netlify.app`) is a full copy that does not touch the live site. Send it to the user with the screenshots.

**Live only after a yes:**
```bash
netlify deploy --prod --dir=dist
```
The site lives at `https://<site>.netlify.app`. If the page uses Convex, set `VITE_CONVEX_URL` (the production URL) in Netlify → Site configuration → Environment variables, or `netlify env:set VITE_CONVEX_URL https://...convex.cloud`, then rebuild.

`template/netlify.toml` sets the build command, `dist`, an SPA fallback and cache headers.

**Domains:** never buy, register or connect a domain from this skill. If the user asks, explain the steps (Netlify → Domain management) and let them do the purchase.

## Other hosts
If the user already hosts elsewhere (Vercel, Cloudflare Pages, a client's server), build the same `dist` and follow that host's draft-then-live flow.
