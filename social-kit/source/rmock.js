const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1360, height: 800 }, deviceScaleFactor: 2 });
await p.goto('file://' + __dirname + '/mock.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
await p.screenshot({ path: __dirname + '/../Facebook page preview.png', fullPage: true }); await b.close(); })();
