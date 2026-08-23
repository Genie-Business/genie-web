# GenieApps Digital Solutions — Website

A premium, enterprise-grade marketing site for GenieApps Digital Solutions, built to the attached brief: Next.js 15 (App Router), React 19, TypeScript (strict), Tailwind CSS, Framer Motion, GSAP, a hand-built Three.js hero scene, and a working `/admin` CMS.

---

## Quick start

```bash
npm install
cp .env.example .env.local     # defaults work immediately, including a demo admin login
npm run dev
```

Open `http://localhost:3000` for the site, `http://localhost:3000/admin` for the CMS.

**Demo logins** (all shown on the login form itself — tap one to fill it in):

| Role | Email | Password |
|---|---|---|
| Admin | `admin@genieapps.co` | `genie-admin-2026` |
| Editor | `editor@genieapps.co` | `genie-editor-2026` |
| Viewer | `viewer@genieapps.co` | `genie-viewer-2026` |

Roles are modelled (see "Users & roles" in the admin sidebar) but not yet enforced per-account — every one of these three accounts can currently reach every admin page. Real enforcement needs the per-user auth described below.

> **This project was built without live internet access to the npm registry**, so `npm install` has not been run or verified end-to-end in the environment that produced it. Every file was hand-written against known-stable APIs and cross-checked repeatedly (import resolution, export names, Tailwind tokens, no client/server metadata conflicts, no unused imports — see "Verification performed" below), but treat your first `npm install && npm run dev` as the real first build and fix forward if anything surfaces. If something doesn't compile, it's most likely a version pin in `package.json` — bump the offending package and it should resolve.

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint        # ESLint
npm run type-check  # tsc --noEmit
```

---

## Tech stack (as specified in the brief)

| Layer | Choice |
|---|---|
| Framework | Next.js 15, App Router, React 19, TypeScript strict |
| Styling | Tailwind CSS v3 (see "Why v3" below) |
| Animation | Framer Motion (component/scroll animation), GSAP + ScrollTrigger (registered via the smooth-scroll provider), Lenis (smooth scroll) |
| 3D | Three.js — hand-written, **not** react-three-fiber (see "Why vanilla Three.js" below) |
| Data | A local JSON-file store today (`src/lib/server/store.ts`), written to be a near drop-in swap for Prisma once a database is provisioned — see "The admin CMS" |
| Auth | A working demo session system for `/admin` (signed cookies) — not yet the brief's Better Auth/NextAuth, which needs a real user table |
| Validation | Zod (contact form API route) |
| Icons | lucide-react |

### Why Tailwind v3, not v4
Tailwind v4 was current at time of writing, but its CSS-first config (`@theme`, no `tailwind.config.js`) is a meaningfully different authoring model. Since this project couldn't be build-tested against a live npm install, v3's config format — stable for years, extremely well-documented, zero ambiguity in `content` globs or plugin wiring — was the safer bet for a project you need to work on the first try. Upgrading later is a well-trodden path if you want v4.

### Why vanilla Three.js, not react-three-fiber
The brief lists both Three.js and React Three Fiber. You supplied a `threejs-skills` reference package (fundamentals, geometry, materials, lighting, shaders, animation, interaction, postprocessing) — all vanilla Three.js patterns, verified against the official docs. Rather than translate those through an R3F abstraction (and take on R3F/Drei's own version-compatibility questions against React 19, unverifiable here without a live install), the hero scene is written directly against the patterns in that package. It's a thin, framework-agnostic class (`src/components/three/genie-scene-core.ts`) mounted by a five-line React wrapper.

---

## The 3D genie hero

`src/components/three/genie-scene-core.ts` builds the whole scene from primitives — no external model or texture files, so it has zero dependency on network access at build or runtime:

- **Lamp**: a `LatheGeometry` body (revolved profile curve), a curved `TubeGeometry` spout, a partial-arc `TorusGeometry` handle, and a gold rim.
- **Genie**: eleven tapering `TorusGeometry` rings with a custom fresnel/rim-glow shader, topped with a translucent head and the small curl/tip detail echoing your logo's icon.
- **Emergence**: a critically-underdamped spring (see the `Spring` class) drives scale and position from "collapsed in the lamp" to fully emerged, ~450ms after mount, giving an organic overshoot-and-settle "pop" rather than a linear tween.
- **Cursor tracking**: only engages once the emergence spring has settled (per the brief — "cursor proximity tracking only after emergence"), gently rotating the figure toward the pointer.
- **Contact shadow**: a soft shader-based radial-falloff disc grounds the lamp against the white background.
- Respects `prefers-reduced-motion` and is dynamically imported with `ssr: false` since it needs the browser.

**A note on the white-theme revision:** the first version of this scene used additive blending and a colour ramp that faded to near-white — a look tuned to glow against the original dark hero. Once the theme moved to white, that would have washed out to almost nothing (additive blending "adds light" onto what's behind it, which only reads as a glow against something dark). It's now normal-blended with a fully saturated teal ramp (deep teal at the lamp, bright — but never white — teal at the top), higher base opacity, and restrained bloom, so it reads as a solid, glossy, coloured figure rather than smoke that needs darkness to be visible.

The design direction (palette, the "stacked ring" construction, the lamp silhouette) was prototyped and screenshotted as flat HTML/SVG before being ported to 3D — see the reasoning inline in the component comments if you want the "why," not just the "what."

---

## Design system

- **Theme**: white/light throughout — no dark "ink" section backgrounds remain. Rhythm between sections comes from bold teal or gold gradient bands (Consulting, the closing CTA, each service page's "how it works" band, Solar's services band) rather than alternating light/dark.
- **Colour** is sampled directly from your logo files (`#40C4DD`, not a guess), extended into a six-colour system: brand teal, two "ink" tones (now used for text and small accents rather than full section backgrounds), a warm gold accent (the lamp/magic motif), and two neutrals. Full token set in `tailwind.config.ts`.
- **Type**: **Unbounded** for display/headings (echoes the rounded geometric letterforms in your "genie" wordmark) + **Inter** for body/UI, via `next/font/google`.
- **Glassmorphism** (`.glass` in `globals.css`) is now tuned for light backgrounds — a frosted, teal-tinted surface — and used where there's a gradient band behind it to blur (Consulting's feature cards, the contact form, Solar's services cards) rather than on flat white, where it would be invisible.
- Logo appears larger in the navbar than the original pass (~44–52px tall vs. ~32–36px) — this is site-wide since Navbar is shared across every page.
- All section-reveal animation goes through one component (`components/ui/Reveal.tsx`) for a consistent motion vocabulary.

---

## The admin CMS (`/admin`)

Brief §8 asks for a full CMS with role-based access and audit logs. Rather than a hollow shell with disabled buttons, this is a **genuinely working** admin: you can create, edit, and delete content and watch it take effect on the live site immediately.

**What's built:**

| Section | What it does |
|---|---|
| **Dashboard** | Overview counts, recent messages, recent activity |
| **Products & services** | Full editor for Facilit8, AssetPro, Genie, Consulting — every field from brief §6 (value prop, hero stats, features, architecture steps, benefits, industries, FAQs, testimonial) |
| **Blog** | Create, edit, delete posts; changes reflect on `/blog` and the homepage preview immediately |
| **Testimonials** | Add/edit/delete, with a "featured on homepage" toggle |
| **Careers** | Post/edit/close roles; closed roles disappear from the public `/careers` list |
| **Messages** | Every `/contact` and solar-enquiry submission, with status tracking (New/In progress/Resolved) |
| **Settings** | Contact details and social links (saved, not yet wired to override the live footer/contact page — see below) |
| **Users & roles** | Read-focused view of the intended access model (see limitation below) |
| **Audit log** | Every create/update/delete made through the admin, timestamped |
| **Media** | Deliberately a placeholder — see why in-app |

**How it actually persists data without a database:** `src/lib/server/store.ts` reads/writes a JSON file (`.data/db.json`, git-ignored, auto-seeded from the site's default content on first run). Every function in that file is written with the same shape its Prisma equivalent will have — `getProducts()` → `prisma.product.findMany()`, etc. — so migrating to a real database later means changing the *inside* of those functions, not the pages or Server Actions that call them.

**How auth works:** one demo account, a signed session cookie (HMAC-SHA256 via the Web Crypto API — no external library), verified in `src/middleware.ts`. This is genuinely secure as a demo but is **not** the brief's Better Auth/NextAuth — that needs a real `User` table (already modelled in `prisma/schema.prisma`) and a database to check against. See `src/lib/server/auth.ts` for the full reasoning and what to replace.

**What's honestly not built, and why:**
- **Media/file uploads** — needs real object storage (S3, Cloudinary, Vercel Blob). A fake upload button that doesn't store anything would be worse than the explanation currently on that page.
- **Per-user permissions** — the Users & Roles page displays the intended Role/Permission model, but everyone who logs in today uses the one shared demo account, so roles aren't actively enforced yet.
- **Generic Pages/Sections builder** — the brief's most abstract CMS concept (arbitrary JSON section content per page). The public site renders from typed content (products, blog posts, etc.), not from a generic section renderer, so building an editor for a structure nothing consumes would be disconnected from what's actually on the site.
- **Navigation management** — the nav is currently a few hardcoded links (`src/lib/constants.ts`); a drag-and-drop nav builder wasn't prioritised over the content CRUD above.
- **Settings → live site** — saved and displayed, but `SITE.email`/`phone`/`address` in `src/lib/constants.ts` (used by Footer, Contact, Careers) are still static. Wiring this through means those components need to receive settings as a prop from a server-fetched parent, the same pattern already used for Testimonials — a small, mechanical follow-up.

**Important — this won't persist on Vercel's default deployment.** A JSON file on disk works for local dev and a single always-on Node.js server, but serverless/edge platforms (Vercel's default) have an ephemeral filesystem per invocation. Don't rely on the admin for real content management until `DATABASE_URL` is provisioned and `store.ts` is pointed at Prisma.

---

## Project structure

```
src/
  app/
    products/{facilit8,assetpro,genie}/   → product pages (share ServicePageTemplate, read from the store)
    services/consulting/                  → consulting page (same template)
    solar/                                → bespoke solar page (segments, EPC, financing, enquiry form)
    services/                             → services hub
    blog/, blog/[slug]/                   → listing + dynamic post (store-backed)
    about/, careers/, contact/, privacy/, terms/
    admin/login/                          → CMS login
    admin/(dashboard)/                    → CMS shell + every CRUD screen (auth-gated layout)
    api/contact/route.ts                  → Zod-validated, persists to the store
    sitemap.ts, robots.ts
  components/
    three/                → the vanilla Three.js scene + its React wrapper
    layout/                → Navbar (Services dropdown), MobileMenu, Footer
    home/                  → homepage sections (several now server-fetch from the store)
    services/              → ServicePageTemplate + contact/enquiry forms
    admin/                 → every CMS screen's UI (forms, managers, sidebar)
    ui/                    → Button, Reveal, SectionHeading, GlassCard, FAQAccordion, AnimatedCounter, Container
    providers/              → Lenis + GSAP ScrollTrigger sync
  lib/
    server/                → store.ts (data layer), auth.ts (sessions), actions.ts (all mutations)
    data/                  → seed content for the store; no longer read directly by pages
    constants.ts, utils.ts
  types/                   → shared TypeScript types (mirror the Prisma models 1:1)
  middleware.ts            → protects /admin/*
prisma/schema.prisma       → full target data model
```

Every "service" (Facilit8, AssetPro, Genie, Solar, Consulting) has its own dedicated page and nav entry — four of the five share `ServicePageTemplate`; Solar gets a bespoke page per brief §7.

---

## Environment variables

See `.env.example` for the full list with comments. Working defaults are provided for everything needed to run locally, including `/admin` — nothing extra to generate before your first `npm run dev`.

---

## Legal pages

`/privacy` and `/terms` are complete, genuine drafts (NDPR-aware, structured for a SaaS + consulting + solar business) — but **have them reviewed by a lawyer licensed in your jurisdiction before publishing**. I'm not a lawyer and these pages carry real obligations once live.

---

## Deploying

Built for Vercel, per the brief:

1. Push this repo to GitHub/GitLab/Bitbucket.
2. Import it in Vercel.
3. Add the environment variables from `.env.example` that you're actually using — **change `AUTH_SECRET`** away from the local-dev default before deploying anywhere public.
4. Provision a database and point `DATABASE_URL` at it before relying on `/admin` in production (see "The admin CMS" above — the JSON store doesn't persist on serverless).
5. Deploy — Next.js on Vercel needs no extra config here (no `vercel.json` required).

`next.config.ts` already sets security headers (CSP, X-Frame-Options, etc.) per brief §11.

---

## Verification performed without a live install

Since `npm install` requires network access this environment didn't have, correctness was checked statically instead, re-run after every major change (most recently after the admin build and white-theme conversion):
- Every `@/...` import resolves to a real file.
- Every named import (including Server Actions' async function exports) has a matching export in its target file.
- No file marked `"use client"` also exports `metadata` (a real Next.js build error if present).
- Every Tailwind colour/radius/spacing token used in components exists in `tailwind.config.ts` or Tailwind's default scale.
- No unused imports anywhere in `src/`.
- No `React.X` namespace usage without an actual `React` import (a real compile error under this project's module settings) — caught and fixed several instances of this across both the original build and the admin.

This isn't a substitute for a real `npm run build`, which you should still run first — but it catches the class of error a build would report as "Module not found" or a type error before you ever see it.
