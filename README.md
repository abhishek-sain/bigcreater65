# BIGCREATER65 Website

A software development & digital marketing marketing website for BIGCREATER65, built with React, TypeScript, Vite, Tailwind CSS, React Three Fiber, Motion, and GSAP. Deployed as a fully static site on GitHub Pages.

## Stack

- **Vite + React 19 + TypeScript** — app shell and routing (`react-router-dom`)
- **Tailwind CSS v4** — design system (see `src/index.css` for color/font tokens)
- **React Three Fiber + Drei** — the lazy-loaded 3D hero scene (`src/three/`)
- **Motion** — micro-interactions and entrance animation (`src/sections/Hero.tsx`)
- **GSAP + ScrollTrigger** — scroll-reveal animations (`src/animations/useScrollReveal.ts`)
- **react-helmet-async** — per-page SEO tags + JSON-LD (`src/seo/Seo.tsx`)
- **lucide-react** — icon set

## Local development

```bash
npm install
npm run dev
```

The dev server prints a local URL (typically `http://localhost:5173/bigcreater65/` — note the `/bigcreater65/` base path, which matches production).

## Production build

```bash
npm run build    # type-checks, builds to dist/, then generates dist/sitemap.xml
npm run preview  # serve the built dist/ locally to sanity-check it
```

## Project structure

```
src/
  components/   shared UI (Button, Card, Accordion, ServiceCard, icon map)
  sections/     homepage sections (Hero, ValueProp, Services, Process, FAQ, CTA, ...)
  pages/        route-level pages (Home, About, ServiceDetail, Contact, ...)
  layouts/      Header, Footer, Layout wrapper, floating WhatsApp button
  three/        the 3D hero (lazy-loaded, with a static CSS fallback)
  animations/   the GSAP scroll-reveal hook
  data/         site config, services content, FAQs, portfolio, process steps
  seo/          <Seo> component + JSON-LD helpers (Organization, Service, FAQ, Breadcrumb)
scripts/
  generate-sitemap.mjs   writes dist/sitemap.xml from the same route data used by the app
public/
  404.html      GitHub Pages SPA deep-link redirect trick (see comments in the file)
  robots.txt
```

## Configuration still needed

Search the codebase for `TODO` / `YOUR_` to find every placeholder. In particular, in `src/data/site.ts`:

- `whatsappNumber` — real WhatsApp number in international format (e.g. `9198XXXXXXXX`), used by the floating WhatsApp button and the contact page.
- `email` — real business email. Until a Formspree form is configured (see below), the contact form falls back to opening a pre-filled `mailto:` draft to this address.
- `formspreeId` — optional. Create a free form at [formspree.io](https://formspree.io), and paste its form ID here to make the contact form submit directly (instead of falling back to `mailto:`). GitHub Pages has no backend, so this (or an equivalent third-party form service) is required for in-page submission.
- Social links beyond Instagram, if/when available.

Also replace:
- `public/favicon.svg` with a real BIGCREATER65 mark (currently the Vite template placeholder).
- The demonstration projects in `src/data/content.ts` (`portfolio` array, marked `isDemo: true`) with real case studies once client projects are available and approved for sharing.
- The (currently unused) `src/sections/Testimonials.tsx` component can be wired into `src/pages/Home.tsx` once you have real client testimonials — no fake reviews have been added.

## Deploying to GitHub Pages

This repo is deployed via GitHub Actions (`.github/workflows/deploy.yml`), which builds the site and publishes `dist/` to GitHub Pages on every push to `main`.

**One-time setup, in the GitHub repo's settings:**

1. Go to **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Push to `main` (or re-run the workflow from the **Actions** tab) — the site will be published at:
   `https://abhishek-sain.github.io/bigcreater65/`

If you later deploy under a different repo name or a custom domain, update:
- `base` in `vite.config.ts`
- `basename` in `src/main.tsx`
- `SITE_URL` in `scripts/generate-sitemap.mjs` and `site.url` in `src/data/site.ts`
- `public/robots.txt`'s `Sitemap:` line
- `pathSegmentsToKeep` in `public/404.html` (set to `0` if using a custom domain at the root, since there's no `/bigcreater65/` path segment to skip)
- Add a `public/CNAME` file containing the custom domain

## Google Search Console / Bing Webmaster Tools / Analytics

1. **Google Search Console**: add a property for `https://abhishek-sain.github.io/bigcreater65/` (or your custom domain), verify ownership via the HTML tag or DNS method Search Console provides, then submit `sitemap.xml` under **Sitemaps**.
2. **Indexing**: use **URL Inspection** in Search Console to check whether individual pages are indexed — a live, deployed site is not automatically indexed by Google; indexing happens over time after submission and crawling.
3. **Bing Webmaster Tools**: add the same site at [bing.com/webmasters](https://www.bing.com/webmasters) (it can also import a verified Search Console property) and submit the same sitemap URL.
4. **Google Analytics 4**: once you have a GA4 Measurement ID, add the standard `gtag.js` snippet to `index.html`'s `<head>` (not included by default, to avoid loading analytics before you've actually created a property).

## Known limitations / honest notes

- This is a client-rendered SPA (no server-side rendering or static pre-rendering of each route into its own HTML file). `react-helmet-async` updates `<title>`/meta tags/JSON-LD client-side after each route loads, which works for browsers and for crawlers that execute JavaScript (Googlebot does), but a crawler that does *not* execute JavaScript will only see `index.html`'s default meta tags. If true static pre-rendering per route becomes a priority, that's a follow-up task (e.g. a prerendering build step).
- No Google Analytics / Search Console verification is wired in yet — see above.
- Contact form has no live backend by design (GitHub Pages can't run one); it either posts to Formspree if configured, or opens a `mailto:` draft.
