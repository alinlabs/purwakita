const fs = require('fs');

const files = [
  'src/pages/wisata/detail/SectionHeroBento.tsx',
  'src/pages/wisata/detail/SectionHeaderImage.tsx',
  'src/pages/kuliner/detail/SectionHeroBento.tsx',
  'src/pages/penginapan/detail/SectionHeaderFoto.tsx',
  'src/pages/acara/detail/SectionPosterHero.tsx',
  'src/pages/gayahidup/detail/SectionHeroLifestyle.tsx',
];

const targetContent = `  let images = [];
  if (item.gallery && item.gallery.length > 0) {
    images = item.gallery;
  } else if (item.images && item.images.length > 0) {
    images = item.images;
  } else {
    images = [baseImage];
  }`;

const replacementContent = `  let rawImages = [];
  if (item.gallery && item.gallery.length > 0) {
    rawImages = item.gallery;
  } else if (item.images && item.images.length > 0) {
    rawImages = item.images;
  } else {
    rawImages = [baseImage];
  }
  const images = item.video ? [rawImages[0], ...rawImages] : rawImages;`;

for (const file of files) {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    if (content.includes(targetContent)) {
      content = content.replace(targetContent, replacementContent);
      fs.writeFileSync(file, content, 'utf8');
      console.log(`Updated ${file}`);
    } else {
      console.log(`Target content not found in ${file}`);
      // Let's print out the actual fragment around 'let images = [];'
      const idx = content.indexOf('let images =');
      if (idx !== -1) {
        console.log("Snippet:", content.substring(Math.max(0, idx - 50), idx + 200));
      }
    }
  } else {
    console.log(`File not found: ${file}`);
  }
}
