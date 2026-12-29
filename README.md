# Tendai Makaripe — Portfolio

Single-page journalist portfolio: plain HTML + precompiled Tailwind (`styles.css`).

## Wiring up
- `images/share.jpg` (1200 x 630) is the picture shown when the site is shared on Facebook, WhatsApp, LinkedIn or X.
- Page order follows Tendai's December 2026 review: introduction, featured story, newsrooms (TNN, Children's Voices), what happened next, selected reporting, about, teaching, research, books, awards, photographs, contact.
- Photos live in `images/`. To add one, copy a `<figure>` block in "Reporting and recognition". To add an award group, copy an `<article>` in "Awards".
- Archived PDFs go in `clips/` as `story-1.pdf`, `story-2.pdf`, …
- Add a story by copying an `<article class="clip">` block and setting
  `data-category` to `health`, `children`, `citizenship` or `accountability`. Research and books have their own sections.

## Deploy
Live at https://www.tendaimakaripe.co.zw (tendaimakaripe.co.zw redirects there). DNS is at Runtime: CNAME records for the bare domain and www point to Vercel, with the Cloudflare proxy off.

Import this repo in Vercel (Framework preset: **Other**, no build command). Every push to `main` redeploys.

## Styles
`styles.css` is precompiled Tailwind (fast to load, no in-browser compiler).
After changing classes in `index.html`, rebuild it:

```bash
npx tailwindcss@3.4.16 -c tailwind.config.js -i tailwind.input.css -o styles.css --minify
```
