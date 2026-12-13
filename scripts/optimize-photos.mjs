import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const sourceDir = 'photos';
const outputDir = 'public/photos/optimized';
const sizes = [600, 1600, 2560];

async function walk(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true }).catch(() => []);
  const files = [];
  for (const entry of entries) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(absolute));
    else if (/\.(jpe?g|png|webp)$/i.test(entry.name)) files.push(absolute);
  }
  return files;
}

const files = await walk(sourceDir);
await fs.mkdir(outputDir, { recursive: true });

for (const file of files) {
  const relative = path.relative(sourceDir, file);
  const parsed = path.parse(relative);
  const destination = path.join(outputDir, parsed.dir);
  await fs.mkdir(destination, { recursive: true });

  for (const width of sizes) {
    const base = path.join(destination, `${parsed.name}-${width}`);
    await sharp(file)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(`${base}.webp`);
    await sharp(file)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .jpeg({ quality: 85, mozjpeg: true })
      .toFile(`${base}.jpg`);
  }
}

console.log(files.length ? `Optimized ${files.length} source photos.` : 'No photos found in photos/. Add source photos to generate optimized versions.');
