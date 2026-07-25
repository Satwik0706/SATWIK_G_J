# Satwik G J — Personal Portfolio

A premium personal brand website built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4,
and Framer Motion. Dark-first theme with aurora gradients, glassmorphism, cursor glow, and
scroll animations.

## Structure

- **Landing page** (`/`) — hero that routes into the two portals below
- **About Me portal** (`/about`) — story, journey, education timeline, philosophy, hobbies, books, games, contact
- **Portfolio portal** (`/portfolio`) — dashboard, featured projects, skills, education, coding profiles, achievements, placeholder sections, contact
- **Admin panel** (`/admin`) — password-gated JSON content editor (see below)

All content lives in `src/data/*.json` — **nothing is hardcoded** in the components. Edit the JSON,
the site updates.

```
src/
  app/            → routes (page.tsx per route, layout.tsx, globals.css)
  components/
    admin/        → admin panel UI
    sections/     → project cards, coding-profile cards
    shared/       → navbar, footer, theme provider, cursor glow, reveal wrapper
    ui/           → button, badge, section heading, coming-soon card
  data/           → *** all editable content (JSON) ***
  lib/            → data.ts (typed getters), utils.ts (cn helper)
public/
  images/         → avatar + project images (currently placeholder SVGs)
  resume/         → resume file (currently a placeholder README.txt)
```

---

## 1. Run it locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

```bash
npm run build   # production build — verify before every deploy
npm start       # run the production build locally
```

---

## 2. Add your real content

Everything is data-driven. To update the site, **edit the JSON files in `src/data/`** — no
component code needs to change for content updates.

| File | Controls |
|---|---|
| `profile.json` | Name, title, bio, journey, philosophy, leadership, goals, hobbies, books, games, resume path, avatar path |
| `projects.json` | Featured project cards (title, description, tech, github, demo, features, challenges) |
| `skills.json` | Skill categories + proficiency bars |
| `education.json` | Education timeline entries |
| `experience.json` | Work experience (currently empty → shows "Coming Soon") |
| `achievements.json` | Achievement cards |
| `certificates.json` | Certifications (currently empty → shows "Coming Soon") |
| `hackathons.json` | Hackathons (currently empty → shows "Coming Soon") |
| `blogs.json`, `gallery.json` | Reserved for future sections |
| `socials.json` | GitHub / LeetCode / LinkedIn / Codeforces / HackerRank / CodeChef links |
| `timeline.json` | "How I got here" year-by-year cards on the About page |

### Add a real photo
Replace `public/images/avatar.svg` with a real photo (e.g. `avatar.jpg`), then update
`"avatar"` in `profile.json` to the new filename.

### Add your real resume
Drop your PDF in `public/resume/` (e.g. `Satwik_Resume.pdf`) and update `"resumeUrl"` in
`profile.json` to `/resume/Satwik_Resume.pdf`.

### Add project images
Add real screenshots to `public/images/projects/`, then point each project's `"image"` field
in `projects.json` at the new file. Use `.jpg`/`.png`/`.webp` for real photos — the bundled
`.svg` files are just gradient placeholders.

### Fill in a placeholder section (e.g. Certifications)
Just add entries to `certificates.json` in the same shape as `achievements.json`. Once the
array is non-empty, wire it up on `/portfolio/page.tsx` the same way achievements are rendered
(swap the `certificates.length ? null : <ComingSoonCard .../>` line for a real list — every
other placeholder section already follows this exact "empty array → Coming Soon card" pattern,
so filling the JSON plus a small render tweak is all that's needed).

### Add a new coding platform (e.g. Codeforces)
It's already wired up — just fill in the URL in `socials.json`:
```json
"codeforces": "https://codeforces.com/profile/yourhandle"
```
The card grid in `/portfolio` auto-detects any non-empty platform and renders it. To add a
platform beyond the ones already supported, edit the `PLATFORMS` array in
`src/components/sections/coding-profile-card.tsx` (icon + label + which `socials.json` key to read).

---

## 3. Using the Admin panel (`/admin`)

- Default password: `satwik-admin` (change it — see below)
- Lets you edit each JSON file in a textarea, validates JSON, and saves to **browser local
  storage** for live preview in your own browser.
- Click **Export** to download the edited file, then replace the matching file in `src/data/`
  and redeploy — that's what actually publishes the change for everyone.

**Change the password:** set an environment variable before building/deploying:
```
NEXT_PUBLIC_ADMIN_PASSWORD=your-new-password
```
(Copy `.env.example` to `.env.local` for local dev, or set it in Vercel → Project → Settings →
Environment Variables for production.)

**Important security note:** this is a client-side-only gate meant as a convenience while there's
no backend — the password ships in the browser bundle, so treat `/admin` as "hidden from casual
visitors," not "secure." Before storing anything sensitive, upgrade to real auth:
- Easiest: [NextAuth.js](https://authjs.dev) with a single credentials provider
- Or: a Next.js Route Handler (`src/app/api/admin/route.ts`) that checks the password
  server-side and writes to a real database (Postgres via [Neon](https://neon.tech) or
  [Supabase](https://supabase.com) pairs nicely with Vercel) instead of `src/data/*.json`.

---

## 4. Extending the site (common asks)

- **Add a new page/section**: create a folder under `src/app/your-route/page.tsx`, add a link
  in `src/components/shared/navbar.tsx`'s `links` array.
- **Add a new "Coming Soon" section**: drop another `<ComingSoonCard label="..." />` in
  `/portfolio/page.tsx`'s placeholder grid.
- **Change colors/theme**: edit the CSS variables at the top of `src/app/globals.css`
  (`--accent`, `--accent-2`, `--accent-3`, `--background`, etc.) — every gradient, glow, and
  badge derives from these.
- **Swap in real Google Fonts** (Inter / Space Grotesk): this project ships with a system-font
  stack so it builds without network access. On Vercel (which has full network access), you can
  restore branded fonts:
  ```tsx
  // src/app/layout.tsx
  import { Inter, Space_Grotesk } from "next/font/google";
  const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
  const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });
  // then add `${inter.variable} ${spaceGrotesk.variable}` to the <body> className
  ```
  and update the `--font-sans` / `--font-display` variables in `globals.css` to `var(--font-inter)`
  / `var(--font-space-grotesk)`.
- **Add GSAP/Three.js flourishes**: both are safe to add later (`npm install gsap three`) —
  keep any Three.js canvas in its own client component and `dynamic()`-import it with
  `ssr: false` so it doesn't block first paint or hurt Lighthouse.

---

## 5. Performance & SEO checklist (already in place)

- Static generation for all routes (`○ Static` in the build output)
- `sitemap.ts` and `robots.ts` generate `/sitemap.xml` and `/robots.txt` automatically
  (`/admin` is disallowed from indexing)
- Per-page `<title>`/`<meta description>` via the Next.js Metadata API
- `next/image` used everywhere for automatic lazy loading + responsive sizing
- Client components are scoped tightly (navbar, theme, cursor glow, reveal, admin) — everything
  else renders on the server
- Run `npm run build && npm start`, then audit with Chrome DevTools → Lighthouse before every
  deploy. If you add large images, compress them (e.g. via squoosh.app) and prefer `.webp`.

---

## 6. Deploying to Vercel

### Option A — Vercel CLI (fastest)
```bash
npm install -g vercel
cd satwik-portfolio
vercel login
vercel            # first deploy — follow prompts, accept defaults (it auto-detects Next.js)
vercel --prod     # promote to production
```

### Option B — GitHub + Vercel dashboard (recommended for ongoing edits)
1. Push this project to a new GitHub repo:
   ```bash
   cd satwik-portfolio
   git init
   git add .
   git commit -m "Initial commit: Satwik portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/satwik-portfolio.git
   git push -u origin main
   ```
2. Go to vercel.com/new, import the repo.
3. Framework preset: **Next.js** (auto-detected). Leave build command (`next build`) and
   output as default.
4. Add environment variable: `NEXT_PUBLIC_ADMIN_PASSWORD` = your chosen password.
5. Click **Deploy**. Every future `git push` to `main` auto-deploys; PRs get preview URLs.

### After deploying
- Update the hardcoded `https://satwikgj.vercel.app` URL (in `src/app/layout.tsx`'s `siteUrl`,
  and in `src/app/sitemap.ts` / `robots.ts`) to your actual production domain.
- Add a custom domain in Vercel → Project → Settings → Domains if you have one.
- Re-run Lighthouse against the live URL and fix anything below ~95.

---

## 7. Tech stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · React Icons ·
JSON-driven content · Vercel-ready

GSAP and Three.js are not wired in by default (to keep the bundle lean and Lighthouse scores
high) but are listed above as optional, easy additions for later motion/3D flourishes.
