import { chromium } from 'playwright-core';
const browser = await chromium.connectOverCDP('http://127.0.0.1:9333');
const page = await browser.contexts()[0].newPage();
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto('https://www.vineyardttc.co.ke/', { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);
const r = await page.evaluate(() => {
  const pick = (sel, n = 0) => { const e = document.querySelectorAll(sel)[n]; if (!e) return null; const s = getComputedStyle(e); const b = e.getBoundingClientRect();
    return { sel, ff: s.fontFamily, fs: s.fontSize, fw: s.fontWeight, lh: s.lineHeight, ls: s.letterSpacing, tt: s.textTransform, color: s.color, bg: s.backgroundColor, pad: s.padding, margin: s.margin, border: s.border, radius: s.borderRadius, shadow: s.boxShadow, w: Math.round(b.width), h: Math.round(b.height) }; };
  return [
    pick('body'), pick('#sp-header'), pick('.logo img'), pick('.sp-megamenu-parent > li > a'), pick('.sp-megamenu-parent > li.active > a'),
    pick('.container'), pick('.sp-slider'), pick('.sppb-sp-slider-text', 0), pick('.sppb-sp-slider-text', 1), pick('.sppb-sp-slider-button a, .sppb-sp-slider-button .sppb-btn', 0), pick('.sppb-sp-slider-button a, .sppb-sp-slider-button .sppb-btn', 1),
    pick('.sppb-feature-box-title, .sppb-addon-title', 0), pick('.sppb-section', 1), pick('.sppb-section', 2), pick('h6'), pick('h2', 4), pick('.sppb-btn', 2),
    pick('.sppb-animated-number'), pick('#sp-footer'), pick('#sp-bottom'), pick('#sp-bottom .sp-module-title, #sp-bottom h3'), pick('#sp-bottom a'), pick('#sp-footer span, #sp-footer'),
  ];
});
console.log(JSON.stringify(r, null, 0).replace(/},{/g, '},\n{'));
await page.close(); await browser.close();
