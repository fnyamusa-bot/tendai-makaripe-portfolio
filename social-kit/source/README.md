# Social kit source

Matches Tendai's website: paper #faf7f1, deep #f2ede3, ink #22262b, soft #4a5058, mute #767c84, burgundy accent #7a2131. Headline in Newsreader, the rest in Inter.

- `cover.html`: Facebook cover, 1640 x 624. Keep text and photo between x 265 and 1375 (the area phones show) and above y 400 (clear of the profile picture).
- `profile.html`: profile picture, 1080 x 1080.
- `mock.html`: desktop and phone page preview.
- `headshot-cut.png`: the 2025 portrait with its background removed.

Rebuild the images (needs Playwright):

```bash
node render.js && node rmock.js && node render-hires.js
```
