import { chromium } from 'playwright-core';
const browser = await chromium.connectOverCDP('http://127.0.0.1:9333');
const page = await browser.contexts()[0].newPage();
await page.setViewportSize({ width: 1440, height: 900 });
for (const p of ['', 'index.php/about', 'index.php/services']) {
  await page.goto('https://www.vineyardttc.co.ke/' + p, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  const r = await page.evaluate(() => {
    const out = [];
    const st = (e) => getComputedStyle(e);
    document.querySelectorAll('.sppb-btn, .sppb-sp-slider-button a').forEach(e => { const s = st(e); out.push(['btn', e.textContent.trim(), s.backgroundColor, s.color, s.borderColor, s.borderRadius, s.fontSize, s.fontWeight, s.padding, s.textTransform]); });
    document.querySelectorAll('.sppb-section').forEach(e => { const s = st(e); if (s.backgroundColor !== 'rgba(0, 0, 0, 0)' || s.backgroundImage !== 'none') out.push(['section', e.textContent.trim().slice(0, 30), s.backgroundColor, s.backgroundImage.slice(0, 80), s.paddingTop, s.paddingBottom]); });
    document.querySelectorAll('.sppb-row-overlay, .overlay-background-image-wrapper, .sppb-addon-overlay, [class*="overlay"]').forEach(e => { const s = st(e); if (s.backgroundColor !== 'rgba(0, 0, 0, 0)' || s.backgroundImage !== 'none') out.push(['overlay', e.className.slice(0, 40), s.backgroundColor, s.backgroundImage.slice(0, 140), s.opacity]); });
    document.querySelectorAll('.sppb-addon-content, .sppb-addon-feature, .sppb-column, .sppb-column-addons').forEach(e => { const s = st(e); if (s.borderLeftWidth !== '0px' || s.borderTopWidth !== '0px') out.push(['border', e.textContent.trim().slice(0, 20), s.borderLeft, s.borderTop, s.borderRadius]); });
    document.querySelectorAll('.sppb-addon-animated-heading *, [class*="typing"], [class*="animated-text"]').forEach(e => { const s = st(e); out.push(['typing', e.className.slice(0, 40), e.textContent.trim().slice(0, 20), s.color]); });
    document.querySelectorAll('.sppb-panel-heading, .sppb-person-name, .sppb-person-designation, .sppb-feature-box-title, .sppb-sp-slider-text, .sp-page-title h2, .sp-page-title .breadcrumb').forEach(e => { const s = st(e); out.push(['text', e.className.slice(0, 30), e.textContent.trim().slice(0, 20), s.color, s.backgroundColor, s.fontSize, s.fontWeight]); });
    document.querySelectorAll('img').forEach(e => { const s = st(e); if (s.borderRadius !== '0px') out.push(['imgRadius', e.src.split('/').pop(), s.borderRadius]); });
    return out;
  });
  console.log('#### ' + (p || 'home'));
  const seen = new Set(); for (const x of r) { const k = JSON.stringify(x); if (!seen.has(k)) { seen.add(k); console.log(k); } }
}
await page.close(); await browser.close();
