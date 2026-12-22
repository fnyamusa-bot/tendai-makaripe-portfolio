# Tendai Makaripe — Portfolio

Single-page journalist portfolio: plain HTML + precompiled Tailwind (`styles.css`).

## Wiring up
- Page order follows Tendai's December 2026 review: introduction, featured story, newsrooms (TNN, Children's Voices), what happened next, selected reporting, about, teaching, research, books, awards, photographs, contact.
- Photos live in `images/`. To add one, copy a `<figure>` block in "Reporting and recognition". To add an award group, copy an `<article>` in "Awards".
- Archived PDFs go in `clips/` as `story-1.pdf`, `story-2.pdf`, …
- Add a story by copying an `<article class="clip">` block and setting
  `data-category` to `health`, `children`, `citizenship` or `accountability`. Research and books have their own sections.

## Deploy
Import this repo in Vercel (Framework preset: **Other**, no build command). Every push to `main` redeploys.

## Styles
`styles.css` is precompiled Tailwind (fast to load, no in-browser compiler).
After changing classes in `index.html`, rebuild it:

```bash
npx tailwindcss@3.4.16 -c tailwind.config.js -i tailwind.input.css -o styles.css --minify
```
