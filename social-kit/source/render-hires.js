const { chromium } = require('playwright');
// Renders the cover and profile picture at twice the size, for sharper text.
(async () => {
  const b = await chromium.launch();
  const d = __dirname + '/';
  for (const [f, w, h, name] of [['cover', 1640, 624, 'Facebook cover 3280x1248 (high res)'], ['profile', 1080, 1080, 'Profile picture 2160x2160 (high res)']]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
    await p.goto('file://' + d + f + '.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: d + '../' + name + '.png' });
  }
  await b.close();
})();
