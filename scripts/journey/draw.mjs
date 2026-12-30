// npm run journey: draws the storyboard's pictures (src/journey/frames.ts) into public/journey/. Run it after changing a frame.
import { mkdirSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';
import { chromium } from 'playwright';

const { outputFiles } = await build({ entryPoints: ['src/journey/frames.ts'], bundle: true, write: false, format: 'iife', globalName: 'journey', logLevel: 'error' });
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
const page = await browser.newPage();
await page.setContent('<!doctype html><html data-theme="light"><body></body></html>');
await page.addScriptTag({ content: outputFiles[0].text });
mkdirSync('public/journey', { recursive: true });
let total = 0;
for (const name of await page.evaluate(() => Object.keys(journey.FRAMES))) {
  const data = Buffer.from((await page.evaluate((n) => journey.draw(n), name)).split(',')[1], 'base64');
  writeFileSync(`public/journey/${name}.webp`, data);
  total += data.length;
  console.log(`${name}.webp ${(data.length / 1024).toFixed(1)} KB`);
}
console.log(`${(total / 1024).toFixed(0)} KB in total`);
await browser.close();
