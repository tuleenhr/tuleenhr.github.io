# tuleenhr.github.io

My portfolio: a one-page site plus two case studies, [KBT](https://tuleenhr.github.io/kbt/) and
[Fiddlie](https://tuleenhr.github.io/fiddlie/). Live at **https://tuleenhr.github.io**.

Built with Next.js (App Router, static export), React, TypeScript and Tailwind CSS, and deployed to
GitHub Pages. No backend: every page is static HTML, and the small interactive pieces (the size-tool loops,
the drag-to-reorder demo, the sample morning brief, the screenshot viewer) run in the browser on
sample data.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run lint
```

## How it's organised

- **`src/content.ts`**: all the words, links, projects and case-study text. Components only handle layout.
- **`src/app/`**: the routes: `/`, `/kbt`, `/fiddlie` and the 404.
- **`src/components/home/`**: the homepage sections. **`src/components/case/`**: the case-study layout,
  diagrams, screenshot viewer and clip player.
- **`public/`**: images, résumés and screen recordings. Product screenshots use sample or demo data only.
- **`scripts/optimize-images.mjs`**: resizes new screenshots in place (`npm run optimize-images`).

## Accessibility

Every page works with a keyboard, has a skip link, and respects `prefers-reduced-motion` (animations
stop and recordings show a still). Text and its colours pass WCAG AA contrast.

## Page views

Page views are counted with [GoatCounter](https://www.goatcounter.com) when `site.goatcounter` is set:
no cookies, no consent banner and no other trackers. Nothing is counted on `localhost`.

## Deploy

`.github/workflows/deploy.yml` builds the site and publishes `out/` to GitHub Pages on every push to `main`.

## Licence

The code is free to read and learn from. The words, photos, résumés and product screenshots are mine or
the products' owners', and aren't licensed for reuse.
