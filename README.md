# Temesgen Worku: Portfolio

A premium full-stack developer portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **next-themes**, **React Hook Form + Zod**, and **Lucide / Devicon** icons.

## Run it

```bash
npm install
cp .env.example .env.local     # then fill in the values (see below)
npm run dev                    # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run verify` | typecheck, lint, unit tests, production build |
| `npm run test` | unit tests (data integrity, contact validation, security helpers) |
| `npm run test:e2e` | Playwright browser tests (build first: `npm run build`; install once with `npx playwright install chromium`) |

## Contact form setup (required for real submissions)

The form posts to `/api/contact`, which sends mail through [Resend](https://resend.com). Set these **server-side** variables:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_TO_EMAIL` | Inbox that receives messages |
| `CONTACT_FROM_EMAIL` | Verified sender (default `onboarding@resend.dev` only delivers to your own Resend account email) |
| `NEXT_PUBLIC_SITE_URL` | Public URL, used for canonical links, sitemap and Open Graph |

Without the key the API answers `503` and the form shows an error. It never pretends a message was sent.

## Deploy

Works on Vercel out of the box: import the repo, add the four variables, deploy. For any Node host: `npm run build && npm start`.

## Where to edit content

Everything personal lives in `src/data/` and is separate from the UI:

- `profile.ts`: name, title, bio, journey, location, résumé path
- `socials.ts`: social links (remove or add a platform here)
- `skills.ts`: technologies (logos are in `public/icons/<name>.svg`)
- `projects.ts`: projects. Set `liveUrl` and the "Live demo" button appears automatically
- `experience.ts`, `education.ts`

Missing information is omitted rather than invented: projects have no "challenges" section and no live links because none were provided. Add them to `projects.ts` when available.

## How the main pieces work (reusable in future projects)

- **Design tokens**: colours are RGB triplets in CSS variables (`globals.css`), swapped by `[data-theme='dark']`. Tailwind maps them in `tailwind.config.ts` (`bg-card`, `text-muted`, …), so `bg-brand/20` opacity works in both themes.
- **Theme**: `next-themes` sets `data-theme` on `<html>` and persists it; `ThemeToggle` waits for mount to avoid hydration mismatch.
- **Layout**: `app/layout.tsx` renders the sticky top `Header` (logo, nav pills, theme toggle, CV button, scroll-progress bar; a drawer replaces the nav below 1280px), `main` and `Footer`. The home page (`app/page.tsx`) is one scrolling page: hero, about, skills, featured projects, journey and contact, each in its own component under `components/home` or `components/sections`. Pages scroll with the window so each route has its own scroll position and normal back/forward behaviour.
- **Page transitions**: `app/template.tsx` re-mounts on every navigation, so `PageTransition` (Framer Motion fade + slide) plays on each route change.
- **Custom T cursor** (`components/cursor/CustomCursor.tsx`): enabled only for fine pointers on screens ≥1024px and not with reduced motion. It moves via `requestAnimationFrame`, ignores pointer events, and draws the T from the TW logo and hides the native cursor only after it mounts successfully. States come from `data-state` attributes styled in CSS.
- **Contact validation**: one Zod schema (`lib/contact-schema.ts`) is used by React Hook Form in the browser and by the API route on the server. The route also has an origin check, rate limit, honeypot, minimum fill time and body-size limit.
- **Skills / projects filtering**: client components with `aria-pressed` toggle groups; no page reload.
