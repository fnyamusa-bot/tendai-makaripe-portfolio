# Social kit source

Benfort brand style: navy #081634, circles #0E2350, royal blue #01308A, emerald #10AB67, ice #C9D6F0. Benfort type rules: Inter throughout, a confident type scale and generous space.

- `cover.html`: Facebook cover, 1640 x 624. Keep text and photo between x 265 and 1375 (the area phones show) and above y 400 (clear of the profile picture).
- `profile.html`: profile picture, 1080 x 1080.
- `mock.html`: desktop and phone page preview.
- `headshot-cut.png`: the 2025 portrait with its background removed.

Rebuild the images (needs Playwright):

```bash
node render.js && node rmock.js && node render-hires.js
```
