# ARK Systems website

The site for ARK Systems LLC, live at https://ark-techsystems.com.

## Stack

- Next.js static export (`output: "export"`), React 19. No server, no database.
- One stylesheet: `app/globals.css`. No Tailwind, no CSS modules, no inline styles.
- Fonts through `next/font`: Syne (headings), JetBrains Mono (labels), Chakra Petch (body).

## Layout

- `app/layout.tsx`: fonts, metadata, viewport.
- `app/page.tsx`: puts the sections in order.
- `app/[section]/page.tsx`: builds the same page at `/services`, `/pricing` and the other section addresses, so a refresh or shared link works without a host rewrite.
- `components/`: one file per section (hero, services, work, process, pricing, about, faq, contact, footer), plus shared pieces (`reveal`, `global-ui`, `logo-mark`, `section-link`).
- `components/section-link.tsx`: every internal link. It scrolls to a section and keeps the address in step, using `lib/scroll.ts`.
- `lib/site.ts`: the contact email and `SECTIONS`, the one list of sections that the nav, footer and per-section pages are built from. A new section goes here.
- `app/not-found.tsx`: the 404 page.
- `public/photos/`: service photos from StockSnap (CC0), cropped to 960x600 and 640x400 WebP, plus `work-*` screenshots of the portfolio sites (whole home page at 960px and 640px wide, and a phone view). Retake those when a client site changes. Keep them out of `public/services/`: a folder with a section's name shadows that section's address.
- Prices live in `components/pricing.tsx`, `components/services.tsx`, and one answer in `components/faq.tsx`. Change all three together.

## Keeping it smooth

These came out of tracing the page, so check with a trace before undoing one:

- The hero is still at rest. No endless animations there.
- Effects animate `transform` and `opacity` only. Fading a colour or a border redraws the element on every frame.
- Hover effects pause while the page scrolls (`html.is-scrolling`, set in `components/global-ui.tsx`). Without that, content sliding under a resting cursor fires them one after another.

## Commands

```bash
npm run dev     # local dev server on http://localhost:3000
npm run lint
npm run build   # writes the static site to out/
```

## Deploy

Render static site, publishing `out/`. It deploys when `main` on GitHub changes. The local branch is `master`:

```bash
git push origin master:main
```

`render.yaml` holds the intended security headers and the `/*` to `/index.html` rewrite that makes section URLs such as `/services` load. Check that Render is actually applying them: `curl -sI https://ark-techsystems.com` should show a `content-security-policy` header.
