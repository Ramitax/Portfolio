/**
 * Optimizes public/images/** to WebP + AVIF variants next to the originals
 * (sharp, Apache-2.0). Run before builds; the app references optimized
 * files via <picture>/NgOptimizedImage.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const imagesDir = path.join(root, 'public', 'images');

const FORMATS = [
  { ext: 'webp', opts: { quality: 80 } },
  { ext: 'avif', opts: { quality: 60 } },
];

// Responsive widths per image kind
const WIDTHS = [400, 700, 1000];

async function optimize() {
  const sharp = (await import('sharp')).default;
  let count = 0;

  async function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        await walk(full);
        continue;
      }
      if (!/\.(jpe?g|png)$/i.test(entry.name)) continue;

      const parsed = path.parse(full);
      const meta = await sharp(full).metadata();
      const widths = WIDTHS.filter((w) => w <= (meta.width ?? w));

      for (const fmt of FORMATS) {
        for (const w of widths) {
          const out = `${parsed.dir}/${parsed.name}-${w}w.${fmt.ext}`;
          await sharp(full)
            .resize({ width: w, withoutEnlargement: true })
            .toFormat(fmt.ext, fmt.opts)
            .toFile(out);
          count++;
        }
        // full-size variant
        const outFull = `${parsed.dir}/${parsed.name}-full.${fmt.ext}`;
        await sharp(full).toFormat(fmt.ext, fmt.opts).toFile(outFull);
        count++;
      }
    }
  }

  if (!fs.existsSync(imagesDir)) {
    console.log('no public/images directory; nothing to optimize');
    return;
  }
  await walk(imagesDir);
  console.log(`optimized ${count} image variants (webp+avif)`);
}

optimize();
