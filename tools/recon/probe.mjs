import { chromium } from 'playwright-core';
import fs from 'node:fs';

const url = process.argv[2] || 'https://www.vineyardttc.co.ke/';
const out = process.argv[3];
const browser = await chromium.connectOverCDP('http://127.0.0.1:9333');
const ctx = browser.contexts()[0];
const page = await ctx.newPage();
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
let stable = 0;
for (let i = 0; i < 40 && stable < 3; i++) {
  await page.waitForTimeout(1000);
  const t = await page.title().catch(() => 'one moment');
  stable = /one moment/i.test(t) ? 0 : stable + 1;
}
await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
const title = await page.title();
const info = await page.evaluate(() => ({
  url: location.href,
  links: [...document.querySelectorAll('a[href]')].map(a => ({ text: a.innerText.trim().replace(/\s+/g, ' '), href: a.href })),
  imgs: [...document.querySelectorAll('img')].map(i => i.currentSrc || i.src),
}));
console.log(JSON.stringify({ title, ...info }, null, 1));
if (out) fs.writeFileSync(out, await page.content());
await page.close();
await browser.close();
