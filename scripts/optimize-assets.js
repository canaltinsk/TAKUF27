const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function run() {
  const root = path.resolve(__dirname, '..');
  const distAssets = path.join(root, 'dist', 'assets');
  const srcAssets = path.join(root, 'src', 'assets');
  const galleryDir = path.join(root, 'public', 'gallery');

  fs.mkdirSync(srcAssets, { recursive: true });
  fs.mkdirSync(galleryDir, { recursive: true });

  const findAsset = (prefix) => {
    const files = fs.readdirSync(distAssets);
    const match = files.find((f) => f.startsWith(prefix));
    if (!match) throw new Error(`Could not find ${prefix} in dist/assets`);
    return path.join(distAssets, match);
  };

  const logoSrc = findAsset('logo-snEuyESm');
  const ekipSrc = findAsset('ekipfoto-');

  // 1. Hero Logo WebP (512x512 with alpha)
  await sharp(logoSrc)
    .resize(512, 512)
    .webp({ quality: 86 })
    .toFile(path.join(srcAssets, 'logo.webp'));

  // 2. Small Navbar & Footer Logo WebP (96x96 with alpha)
  await sharp(logoSrc)
    .resize(96, 96)
    .webp({ quality: 86 })
    .toFile(path.join(srcAssets, 'logo-sm.webp'));

  // 3. Hero Background Photo WebP
  await sharp(ekipSrc)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(path.join(srcAssets, 'ekipfoto.webp'));

  // 4. Static Gallery Sample Photo WebP
  await sharp(ekipSrc)
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(path.join(galleryDir, 'takuf-ekip.webp'));

  // 5. Social Media Open Graph Banner (1200x630)
  const logoOverlay = await sharp(logoSrc).resize(280, 280).png().toBuffer();
  const navyOverlay = Buffer.from(
    '<svg width="1200" height="630"><rect width="1200" height="630" fill="#00205b" fill-opacity="0.78"/></svg>'
  );

  await sharp(ekipSrc)
    .resize(1200, 630, { fit: 'cover' })
    .composite([
      { input: navyOverlay },
      { input: logoOverlay, gravity: 'center' },
    ])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.join(root, 'public', 'og-banner.jpg'));

  console.log('Successfully generated all WebP assets and og-banner.jpg!');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
