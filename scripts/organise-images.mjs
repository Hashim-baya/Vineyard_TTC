// Copies the original site images into public/images according to lib/image-manifest.json.
// - Normal images: byte-identical copy (verified by SHA-256).
// - "delivery" images (originals > 5 MB): resized so the long side is DELIVERY_MAX px, JPEG q90,
//   ICC profile kept, then checked for fidelity against the original (PSNR at display sizes).
// Writes lib/image-data.json (dimensions for next/image) and docs/image-fidelity.json.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const ORIG = path.join(ROOT, 'reference/original-assets');
const PUB = path.join(ROOT, 'public');
const DELIVERY_MAX = 2400;
const QUALITY = 90;
const COMPARE_WIDTHS = [1260, 630]; // 2x and 1x of the largest on-page display width (630 px)

const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'lib/image-manifest.json'), 'utf8')).images;
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');

async function psnr(a, b, width) {
  const ra = await sharp(a).resize({ width, kernel: 'lanczos3' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const rb = await sharp(b).resize({ width: ra.info.width, height: ra.info.height, fit: 'fill', kernel: 'lanczos3' }).removeAlpha().raw().toBuffer();
  let se = 0;
  for (let i = 0; i < ra.data.length; i++) { const d = ra.data[i] - rb[i]; se += d * d; }
  const mse = se / ra.data.length;
  return mse === 0 ? Infinity : 10 * Math.log10((255 * 255) / mse);
}

const data = {};
const fidelity = {};
for (const [key, img] of Object.entries(manifest)) {
  const src = path.join(ORIG, img.original);
  const dest = path.join(PUB, img.file);
  if (!fs.existsSync(src)) throw new Error(`Missing original for ${key}: ${src}`);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const srcBuf = fs.readFileSync(src);
  const meta = await sharp(srcBuf).metadata();

  if (img.delivery) {
    const out = await sharp(srcBuf)
      .resize({ width: meta.width >= meta.height ? DELIVERY_MAX : undefined, height: meta.height > meta.width ? DELIVERY_MAX : undefined, kernel: 'lanczos3', withoutEnlargement: true })
      .keepIccProfile()
      .jpeg({ quality: QUALITY, mozjpeg: true, progressive: true, chromaSubsampling: '4:4:4' })
      .toBuffer();
    fs.writeFileSync(dest, out);
    const outMeta = await sharp(out).metadata();
    const ratioDrift = Math.abs(outMeta.width / outMeta.height - meta.width / meta.height);
    const scores = {};
    for (const w of COMPARE_WIDTHS) scores[`psnr@${w}px`] = Number((await psnr(srcBuf, out, w)).toFixed(2));
    fidelity[key] = {
      original: { path: img.original, width: meta.width, height: meta.height, bytes: srcBuf.length, sha256: sha(srcBuf) },
      delivery: { path: img.file, width: outMeta.width, height: outMeta.height, bytes: out.length, sha256: sha(out), quality: QUALITY, iccKept: Boolean(outMeta.icc) === Boolean(meta.icc) },
      aspectRatioDrift: Number(ratioDrift.toFixed(5)),
      ...scores,
    };
    data[key] = { src: img.file, width: outMeta.width, height: outMeta.height };
    console.log(`delivery ${key}: ${meta.width}x${meta.height} ${(srcBuf.length / 1048576).toFixed(1)}MB -> ${outMeta.width}x${outMeta.height} ${(out.length / 1048576).toFixed(2)}MB`, scores);
  } else {
    fs.copyFileSync(src, dest);
    if (sha(fs.readFileSync(dest)) !== sha(srcBuf)) throw new Error(`Copy mismatch for ${key}`);
    data[key] = { src: img.file, width: meta.width, height: meta.height };
  }
  data[key].alt = img.alt;
}

fs.writeFileSync(path.join(ROOT, 'lib/image-data.json'), JSON.stringify(data, null, 2) + '\n');
fs.writeFileSync(path.join(ROOT, 'docs/image-fidelity.json'), JSON.stringify(fidelity, null, 2) + '\n');
console.log(`done: ${Object.keys(data).length} images`);
