const { chromium } = require('playwright');
(async () => {
  const [mode, w, h, out, ov] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: +w, height: +h } });
  p.on('console', m => console.log('console:', m.text()));
  p.on('pageerror', e => console.log('err:', e.message));
  await p.goto(`http://localhost:8765/index.html?mode=${mode}&w=${w}&h=${h}`);
  await p.waitForFunction('window.DONE', null, { timeout: 120000 });
  if (ov) await p.evaluate(h => { document.getElementById('ov').innerHTML = h; }, require('fs').readFileSync(ov, 'utf8'));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(300);
  await p.screenshot({ path: out });
  await b.close();
})();
