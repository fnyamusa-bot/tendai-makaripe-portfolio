const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const d = __dirname + '/';
  for (const [f, w, h] of [['cover', 1640, 624], ['profile', 1080, 1080]]) {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await p.goto('file://' + d + f + '.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: d + '../' + (f === 'cover' ? 'Facebook cover 1640x624' : 'Profile picture 1080x1080') + '.png' });
  }
  await b.close();
})();
