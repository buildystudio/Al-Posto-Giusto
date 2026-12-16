import { promises as fs } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT_DIR = process.cwd();
const IMAGES_DIR = path.join(ROOT_DIR, 'public', 'images');
const RAW_ARCHIVE_DIR = path.join(ROOT_DIR, '.raw-assets');
const METADATA_PATH = path.join(ROOT_DIR, 'lib', 'image-metadata.json');

const RESPONSIVE_SIZES = [
  { key: 'mobile', width: 640 },
  { key: 'tablet', width: 1280 },
  { key: 'desktop', width: 2400 },
];

const GENERATED_PATTERN = /-(mobile|tablet|desktop|fallback)\.(avif|webp|jpe?g)$/i;
const SOURCE_EXTENSION_PATTERN = /\.(jpe?g|png|webp)$/i;

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function main() {
  await ensureDir(IMAGES_DIR);
  await ensureDir(RAW_ARCHIVE_DIR);

  const entries = await fs.readdir(IMAGES_DIR, { withFileTypes: true });
  const sourceFiles = entries
    .filter(
      (entry) =>
        entry.isFile() &&
        SOURCE_EXTENSION_PATTERN.test(entry.name) &&
        !GENERATED_PATTERN.test(entry.name)
    )
    .map((entry) => entry.name)
    .sort();

  let existingMetadata = {};
  try {
    const rawJson = await fs.readFile(METADATA_PATH, 'utf8');
    existingMetadata = JSON.parse(rawJson);
  } catch {
    existingMetadata = {};
  }

  if (sourceFiles.length === 0) {
    console.log('No new raw images found in public/images. Metadata intact.');
    return;
  }

  const metadata = { ...existingMetadata };

  for (const filename of sourceFiles) {
    const srcPath = path.join(IMAGES_DIR, filename);
    const baseName = filename.replace(SOURCE_EXTENSION_PATTERN, '');
    const publicKey = `/images/${baseName}`;

    // Rotate according to EXIF orientation before reading dimensions/writing outputs
    const basePipeline = sharp(srcPath).rotate();
    const { data: normalizedBuffer, info } = await basePipeline.toBuffer({
      resolveWithObject: true,
    });

    const width = info.width;
    const height = info.height;

    const variants = {};

    for (const size of RESPONSIVE_SIZES) {
      const targetWidth = Math.min(size.width, width);
      const resized = sharp(normalizedBuffer).resize({
        width: targetWidth,
        withoutEnlargement: true,
      });

      const avifName = `${baseName}-${size.key}.avif`;
      const webpName = `${baseName}-${size.key}.webp`;

      await resized
        .clone()
        .avif({ quality: 72, effort: 5 })
        .toFile(path.join(IMAGES_DIR, avifName));

      await resized
        .clone()
        .webp({ quality: 86 })
        .toFile(path.join(IMAGES_DIR, webpName));

      variants[size.key] = {
        avif: `/images/${avifName}`,
        webp: `/images/${webpName}`,
        width: targetWidth,
      };
    }

    // Progressive JPEG fallback for legacy clients and OpenGraph compatibility
    const fallbackName = `${baseName}-fallback.jpg`;
    await sharp(normalizedBuffer)
      .resize({ width: Math.min(1920, width), withoutEnlargement: true })
      .jpeg({ quality: 88, progressive: true, mozjpeg: true })
      .toFile(path.join(IMAGES_DIR, fallbackName));

    // Tiny blur placeholder (12px wide WebP base64)
    const blurBuffer = await sharp(normalizedBuffer)
      .resize({ width: 12 })
      .webp({ quality: 35 })
      .toBuffer();

    metadata[publicKey] = {
      baseName,
      width,
      height,
      aspectRatio: `${width} / ${height}`,
      blurDataURL: `data:image/webp;base64,${blurBuffer.toString('base64')}`,
      fallbackSrc: `/images/${fallbackName}`,
      variants,
    };

    // Archive raw original outside public/ so unoptimized images are never deployed
    const archiveTarget = path.join(RAW_ARCHIVE_DIR, filename);
    await fs.rename(srcPath, archiveTarget);
    console.log(`Optimized ${filename} -> AVIF/WebP (mobile/tablet/desktop) + archived raw asset.`);
  }

  await ensureDir(path.dirname(METADATA_PATH));
  await fs.writeFile(METADATA_PATH, `${JSON.stringify(metadata, null, 2)}\n`, 'utf8');
  console.log(`Updated ${path.relative(ROOT_DIR, METADATA_PATH)}.`);
}

main().catch((err) => {
  console.error('Image optimization failed:', err);
  process.exit(1);
});
