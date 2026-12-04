// Crawl vineyardttc.co.ke through a real Chrome session (CDP) and save pages + assets.
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const OUT = process.argv[2];
const ORIGIN = 'https://www.vineyardttc.co.ke';
const seeds = [
  '/', '/index.php', '/index.php/about', '/index.php/services', '/index.php/vineyard-insights',
  '/index.php/contact', '/index.php/home2', '/index.php/contact2',
  '/index.php/contact?view=contact&id=1:contact&catid=4',
  '/robots.txt', '/sitemap.xml', '/index.php?option=com_content&view=featured&format=feed&type=rss',
  '/index.php/component/search', '/index.php/component/finder',
];
const SKIP = /component\/users|\/administrator|logout|task=|format=pdf|print=1|tmpl=component|\.(jpg|jpeg|png|gif|webp|svg|pdf|css|js|ico|woff2?|ttf|eot|mp4|zip|docx?)(\?|$)/i;

fs.mkdirSync(path.join(OUT, 'pages'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });

const browser = await chromium.connectOverCDP('http://127.0.0.1:9333');
const ctx = browser.contexts()[0];
const page = await ctx.newPage();

const assetLog = {};
page.on('response', async (res) => {
  try {
    const u = new URL(res.url());
    if (!u.hostname.endsWith('vineyardttc.co.ke')) { assetLog[res.url()] = { external: true, type: res.request().resourceType() }; return; }
    const type = res.request().resourceType();
    if (!['image', 'stylesheet', 'font', 'script', 'media'].includes(type)) return;
    if (res.status() !== 200) { assetLog[res.url()] = { status: res.status(), type }; return; }
    const p = path.join(OUT, 'assets', decodeURIComponent(u.pathname));
    if (!fs.existsSync(p)) {
      const body = await res.body();
      fs.mkdirSync(path.dirname(p), { recursive: true });
      fs.writeFileSync(p, body);
    }
    assetLog[res.url()] = { status: 200, type, file: path.relative(OUT, p) };
  } catch {}
});

const norm = (href) => {
  try {
    const u = new URL(href, ORIGIN);
    if (!u.hostname.endsWith('vineyardttc.co.ke')) return null;
    u.hash = '';
    u.hostname = 'www.vineyardttc.co.ke';
    u.protocol = 'https:';
    return u.pathname + u.search;
  } catch { return null; }
};
const slugOf = (p) => (p.replace(/^\/+/, '').replace(/[^a-z0-9]+/gi, '_') || 'root').slice(0, 120);

async function settle() {
  let stable = 0;
  for (let i = 0; i < 40 && stable < 3; i++) {
    await page.waitForTimeout(1000);
    const t = await page.title().catch(() => 'one moment');
    stable = /one moment/i.test(t) ? 0 : stable + 1;
  }
  await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
}

async function autoscroll() {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); }
    window.scrollTo(0, 0);
  }).catch(() => {});
  await page.waitForTimeout(800);
}

const queue = [...seeds];
const seen = new Set();
const index = [];
const MAX = 300;

while (queue.length && index.length < MAX) {
  const p = queue.shift();
  if (seen.has(p)) continue;
  seen.add(p);
  const slug = slugOf(p);
  const dir = path.join(OUT, 'pages', slug);
  fs.mkdirSync(dir, { recursive: true });
  let status = null, finalUrl = null, title = null;
  try {
    await page.setViewportSize({ width: 1440, height: 900 });
    const resp = await page.goto(ORIGIN + p, { waitUntil: 'domcontentloaded', timeout: 60000 });
    status = resp?.status();
    await settle();
    await autoscroll();
    finalUrl = page.url();
    title = await page.title();
    const ct = await page.evaluate(() => document.contentType);
    fs.writeFileSync(path.join(dir, 'page.html'), await page.content());
    const data = await page.evaluate(() => {
      const meta = {};
      document.querySelectorAll('meta').forEach(m => { const k = m.getAttribute('name') || m.getAttribute('property'); if (k) meta[k] = m.getAttribute('content'); });
      return {
        lang: document.documentElement.lang,
        meta,
        canonical: document.querySelector('link[rel=canonical]')?.href || null,
        headings: [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => ({ tag: h.tagName, text: h.innerText.trim().replace(/\s+/g, ' ') })),
        links: [...document.querySelectorAll('a[href]')].map(a => ({ text: (a.innerText || a.getAttribute('aria-label') || a.title || '').trim().replace(/\s+/g, ' '), href: a.getAttribute('href'), abs: a.href, target: a.target || null })),
        images: [...document.querySelectorAll('img')].map(i => ({ src: i.currentSrc || i.src, alt: i.alt, w: i.naturalWidth, h: i.naturalHeight, rw: Math.round(i.getBoundingClientRect().width), rh: Math.round(i.getBoundingClientRect().height) })),
        bgImages: [...new Set([...document.querySelectorAll('*')].map(e => getComputedStyle(e).backgroundImage).filter(b => b && b !== 'none' && b.includes('url(')))],
        forms: [...document.querySelectorAll('form')].map(f => ({ action: f.action, method: f.method, id: f.id, cls: f.className, fields: [...f.querySelectorAll('input,textarea,select,button')].map(i => ({ tag: i.tagName, type: i.type, name: i.name, id: i.id, required: i.required, placeholder: i.placeholder, label: (i.labels && i.labels[0]?.innerText.trim()) || null, value: i.type === 'hidden' ? null : i.value })) })),
        iframes: [...document.querySelectorAll('iframe')].map(f => f.src),
        bodyClass: document.body?.className,
        text: document.body?.innerText || '',
      };
    });
    fs.writeFileSync(path.join(dir, 'data.json'), JSON.stringify({ path: p, status, finalUrl, title, contentType: ct, ...data }, null, 1));
    fs.writeFileSync(path.join(dir, 'text.txt'), data.text);
    if (ct === 'text/html') {
      await page.screenshot({ path: path.join(dir, 'desktop-1440.png'), fullPage: true });
      await page.setViewportSize({ width: 390, height: 844 });
      await page.waitForTimeout(1200);
      await autoscroll();
      await page.screenshot({ path: path.join(dir, 'mobile-390.png'), fullPage: true });
    }
    for (const l of data.links) {
      const n = norm(l.abs);
      if (n && !SKIP.test(n) && !seen.has(n) && !queue.includes(n)) queue.push(n);
    }
    // sitemap / feed links
    if (/xml|rss/.test(ct) || p.includes('sitemap') || p.includes('feed')) {
      const raw = await page.evaluate(() => document.documentElement.outerHTML);
      for (const m of raw.matchAll(/https?:\/\/(?:www\.)?vineyardttc\.co\.ke[^<"'\s]*/g)) {
        const n = norm(m[0].replace(/&amp;/g, '&'));
        if (n && !SKIP.test(n) && !seen.has(n) && !queue.includes(n)) queue.push(n);
      }
    }
    console.log(`${status} ${p} -> ${finalUrl} | ${title}`);
  } catch (e) {
    console.log(`ERR ${p}: ${e.message.split('\n')[0]}`);
  }
  index.push({ path: p, slug, status, finalUrl, title });
  fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify(index, null, 1));
  fs.writeFileSync(path.join(OUT, 'assets.json'), JSON.stringify(assetLog, null, 1));
  await page.waitForTimeout(1500);
}
console.log(`done: ${index.length} pages, queue left ${queue.length}`);
await page.close();
await browser.close();
