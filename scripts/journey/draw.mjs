// npm run journey: draws the storyboard's scenes (src/journey/scenes.js) into public/journey/, in three sizes.
// Run it after changing a scene.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';

const font = readFileSync('node_modules/@fontsource/league-gothic/files/league-gothic-latin-400-normal.woff2').toString('base64');
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
await page.setContent(`<style>@font-face{font-family:LG;src:url(data:font/woff2;base64,${font})}body{margin:0}svg{display:block}</style><div id="a"></div>`);
await page.addScriptTag({ path: 'src/journey/scenes.js' });
await page.evaluate(() => document.fonts.load('40px LG'));
mkdirSync('public/journey', { recursive: true });
for (const name of await page.evaluate(() => names)) {
  await page.evaluate((n) => { document.querySelector('#a').innerHTML = scene(n); }, name);
  const shot = (await page.screenshot()).toString('base64');
  for (const [w, q] of [[1600, 0.6], [1100, 0.62], [800, 0.66]]) {
    const url = await page.evaluate(async ([data, w, q]) => {
      const img = new Image(); img.src = `data:image/png;base64,${data}`; await img.decode();
      const c = document.createElement('canvas'); c.width = w; c.height = (w * 9) / 16;
      const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, c.width, c.height);
      return c.toDataURL('image/webp', q);
    }, [shot, w, q]);
    const file = Buffer.from(url.split(',')[1], 'base64');
    writeFileSync(`public/journey/${name}-${w}.webp`, file);
    console.log(`${name}-${w}.webp ${(file.length / 1024).toFixed(0)} KB`);
  }
}
await browser.close();
