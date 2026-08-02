const Jimp = require('jimp');

async function processImage() {
  try {
    const image = await Jimp.read('../src/assets/logo.jpg');
    
    let minX = image.bitmap.width, minY = image.bitmap.height, maxX = 0, maxY = 0;
    
    // threshold for considering a pixel "black"
    // Since the image has dark navy, we need to be careful. Navy is (0, 32, 91). 
    // Black is around (0,0,0) to (15,15,15).
    const isBlack = (r, g, b) => r < 15 && g < 15 && b < 15;

    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
      var red = this.bitmap.data[idx + 0];
      var green = this.bitmap.data[idx + 1];
      var blue = this.bitmap.data[idx + 2];
      
      if (!isBlack(red, green, blue)) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    });

    console.log(`Bounding box: minX=${minX}, minY=${minY}, maxX=${maxX}, maxY=${maxY}`);
    
    const width = maxX - minX;
    const height = maxY - minY;
    
    // We want a perfect square crop to maintain the circle
    const size = Math.max(width, height);
    
    // Center the square over the bounding box
    const centerX = minX + width / 2;
    const centerY = minY + height / 2;
    
    const cropX = Math.max(0, centerX - size / 2);
    const cropY = Math.max(0, centerY - size / 2);
    
    // Crop it
    image.crop(cropX, cropY, size, size);
    
    // Create circular mask for transparency
    image.circle();
    
    // Save as PNG
    await image.writeAsync('../src/assets/logo.png');
    console.log('Image perfectly cropped and saved as logo.png');
    
  } catch (err) {
    console.error(err);
  }
}

processImage();
