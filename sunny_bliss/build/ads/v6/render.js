// Renders _template.html ads to PNG at 2x (1080 wide). Usage: node render.js
const { chromium } = require('playwright');
const path = require('path');
const D = __dirname;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 2400, height: 2200 }, deviceScaleFactor: 2 });
  await p.goto('file://' + path.join(D, '_template.html'), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  for (const a of await p.$$('.ad')) {
    const id = await a.getAttribute('id');
    await a.screenshot({ path: path.join(D, id + '.png') });
  }
  await b.close();
})();
