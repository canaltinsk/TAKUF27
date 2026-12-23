const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// public/gallery klasörüne attığınız .jpg / .jpeg / .png fotoğrafları otomatik olarak .webp formatına sıkıştırır.
// Kullanım: node scripts/optimize-gallery.js
async function optimizeGallery() {
  const galleryDir = path.resolve(__dirname, '..', 'public', 'gallery');
  if (!fs.existsSync(galleryDir)) {
    console.log('public/gallery klasörü bulunamadı.');
    return;
  }

  const files = fs.readdirSync(galleryDir);
  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (!['.jpg', '.jpeg', '.png'].includes(ext)) continue;

    const baseName = path.basename(file, ext);
    const inputPath = path.join(galleryDir, file);
    const outputPath = path.join(galleryDir, `${baseName}.webp`);

    await sharp(inputPath)
      .resize({ width: 1400, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(outputPath);

    console.log(`Dönüştürüldü: ${file} -> ${baseName}.webp`);
  }
}

optimizeGallery().catch((err) => {
  console.error(err);
  process.exit(1);
});
