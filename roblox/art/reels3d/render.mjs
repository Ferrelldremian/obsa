import { chromium } from 'playwright';
import fs from 'fs';
const [id, mode = 'full', fpsArg = '30'] = process.argv.slice(2);
const fps = +fpsArg;
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage();
page.on('console', m => { if (m.type() === 'error') console.log('console:', m.text()); });
page.on('pageerror', e => console.log('pageerror:', e.message));
await page.goto(`http://localhost:8123/reel.html?id=${id}`);
await page.waitForFunction(() => window.READY || window.ERR, null, { timeout: 120000 });
const err = await page.evaluate(() => window.ERR); if (err) { console.log(err); process.exit(1); }
const dur = await page.evaluate(() => window.DURATION);
const dir = `frames_${id}`; fs.mkdirSync(dir, { recursive: true });
const times = mode === 'test' ? (process.argv[5] || '0.5,3,7,8.6,12').split(',').map(Number) : Array.from({ length: Math.round(dur * fps) }, (_, i) => i / fps);
const t0 = Date.now();
for (let i = 0; i < times.length; i++) {
  const url = await page.evaluate(t => window.frame(t), times[i]);
  fs.writeFileSync(mode === 'test' ? `${dir}/test_${times[i]}.jpg` : `${dir}/f${String(i).padStart(4, '0')}.jpg`, Buffer.from(url.split(',')[1], 'base64'));
  if (i % 60 === 0) console.log(id, i, '/', times.length, ((Date.now() - t0) / (i + 1) / 1000).toFixed(2) + 's/frame');
}
await browser.close();
console.log('done', id, times.length);
