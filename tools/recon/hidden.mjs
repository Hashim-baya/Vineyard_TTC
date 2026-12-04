import { chromium } from 'playwright-core';
const browser = await chromium.connectOverCDP('http://127.0.0.1:9333');
const ctx = browser.contexts()[0];
const page = await ctx.newPage();
for (const p of process.argv.slice(2)) {
  await page.goto('https://www.vineyardttc.co.ke/' + p, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(1500);
  const r = await page.evaluate(() => {
    const clean = (e) => e.textContent.replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
    return {
      accordions: [...document.querySelectorAll('.sppb-panel')].map(p => ({ head: clean(p.querySelector('.sppb-panel-heading') || p), body: clean(p.querySelector('.sppb-panel-body') || p), html: (p.querySelector('.sppb-panel-body')||p).innerHTML.length })),
      modals: [...document.querySelectorAll('[id^="sppb-modal-"]:not([id$="-selector"])')].map(m => ({ id: m.id, text: clean(m), imgs: [...m.querySelectorAll('img')].map(i => i.src) })),
      slides: [...document.querySelectorAll('.sppb-carousel-extended-item, .sppb-item, .sp-slider-item, .sppb-slideshow-fullwidth-item, [class*="slide"]')].filter(e=>e.children.length).slice(0,20).map(s => ({ cls: s.className.slice(0,80), text: clean(s).slice(0,300), bg: getComputedStyle(s).backgroundImage })),
      counters: [...document.querySelectorAll('[data-to],[data-count],.sppb-animated-number')].map(c => ({ cls: c.className, to: c.getAttribute('data-to') || c.getAttribute('data-count') || c.getAttribute('data-digit'), text: c.textContent.trim() })),
    };
  });
  console.log('#########', p); console.log(JSON.stringify(r, null, 1));
  await page.waitForTimeout(1500);
}
await page.close(); await browser.close();
