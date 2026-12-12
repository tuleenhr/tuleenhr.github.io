# tuleenhr.github.io

Personal portfolio for Tuleen Rowaihy: a one-page site plus case studies at `/kbt` and `/fiddlie`.
Next.js (App Router) + TypeScript + Tailwind CSS, exported as static HTML and deployed to GitHub Pages.

## Editing words

All copy, links, projects, timeline rows and case-study text live in **`src/content.ts`**.
Change text there; components only handle layout.

- Hide a link (e.g. a private repo): set the project's `href` to `null`.
- Add a portrait: drop `public/me.jpg` in and rebuild. The About section only shows a photo if the file exists.
- Add the Fiddlie annotation screenshot: drop `public/fiddlie/fiddlie-annotation-pins.jpg` in. It appears under "Calm, and only what's theirs." only if the file exists.
- New screenshots: put the originals in `public/kbt/` or `public/fiddlie/`, run `npm run optimize-images` (resizes them in place), and update the width/height in `src/content.ts`.

## Run locally

```bash
npm install
npm run dev
```

`npm run build` writes the static site to `out/`.

## Page views (GoatCounter)

The site counts page views with [GoatCounter](https://www.goatcounter.com): no cookies, so no consent
banner, and no other trackers.

- **Turn it on:** create a GoatCounter account, then set `site.goatcounter` in `src/content.ts` to your
  site code (the `mysite` in `mysite.goatcounter.com`). Until then nothing loads.
- **What's counted:** every page (`/`, `/kbt/`, `/fiddlie/`, the 404), including moves between pages
  without a full reload, plus three click events: `resume-us`, `resume-uk` (the résumé menu) and
  `kbt-live` (Try the Hajruss launch). To count another link, give it `data-track="name"`.
- **Your own visits:** nothing is counted on `localhost`. To skip your visits to the live site too, open
  your GoatCounter dashboard → Settings → "Ignore IPs" and add your IP (the page shows it), or visit
  `https://tuleenhr.github.io/#toggle-goatcounter` once in each browser you use to turn counting off there.

## Deploy

`.github/workflows/deploy.yml` builds and publishes `out/` to GitHub Pages on every push to `main`.
