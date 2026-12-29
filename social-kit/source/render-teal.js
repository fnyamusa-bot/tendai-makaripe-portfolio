const { chromium } = require('playwright');
// Teal on blue version: standard and high-res cover and profile, plus the page preview.
(async () => {
  const b = await chromium.launch(); const d = __dirname + '/';
  const jobs = [['cover-teal',1640,624,1,'Facebook cover 1640x624 (teal)'],['profile-teal',1080,1080,1,'Profile picture 1080x1080 (teal)'],
                ['cover-teal',1640,624,2,'Facebook cover 3280x1248 (teal, high res)'],['profile-teal',1080,1080,2,'Profile picture 2160x2160 (teal, high res)']];
  for (const [f,w,h,s,name] of jobs) {
    const p = await b.newPage({ viewport:{width:w,height:h}, deviceScaleFactor:s });
    await p.goto('file://'+d+f+'.html'); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: d+'../'+name+'.png' }); await p.close();
  }
  const p = await b.newPage({ viewport:{width:1360,height:800}, deviceScaleFactor:2 });
  await p.goto('file://'+d+'mock-teal.html'); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: d+'../Facebook page preview (teal).png', fullPage:true }); await b.close();
})();
