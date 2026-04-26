const fs = require('fs');

const filesToFix = [
  'src/pages/kuliner/detail/SectionTestimoni.tsx',
  'src/pages/wisata/detail/SectionTestimoni.tsx',
  'src/pages/marketplace/toko/detail/SectionUlasanToko.tsx',
  'src/pages/marketplace/produk/detail/SectionTestimoniProduk.tsx',
  'src/pages/penginapan/detail/SectionUlasanReview.tsx'
];

filesToFix.forEach(f => {
  if (!fs.existsSync(f)) {
      console.log('Not found:', f);
      return;
  }
  let content = fs.readFileSync(f, 'utf8');

  // Add onWriteReview to props interface
  if (!content.includes('onWriteReview?: () => void;')) {
      content = content.replace(/(interface .*?Props \{[\s\S]*?)([\s\S]*?\})/, "$1  onWriteReview?: () => void;\n$2");
  }
  
  // Add to function signature
  if (!content.includes(', onWriteReview }')) {
      content = content.replace(/(export default function .*?\(\{.*?)(\}: .*?Props\))/, "$1, onWriteReview $2");
  }
  
  // Pass to BoxTestimoni
  if (!content.includes('onWriteReview={onWriteReview}')) {
      content = content.replace(/<BoxTestimoni (.*?)\/>/, "<BoxTestimoni $1 onWriteReview={onWriteReview} />");
      content = content.replace(/<BoxTestimoni([\s\S]*?)\/>/g, (match) => {
         if (match.includes('onWriteReview')) return match;
         return match.replace('/>', 'onWriteReview={onWriteReview} />');
      });
  }
  
  fs.writeFileSync(f, content);
  console.log('Fixed ', f);
});

// Update the DetailContainer to pass onWriteReview
const containers = [
  { c: 'src/pages/kuliner/detail/DetailContainer.tsx', tag: '<SectionTestimoni ' },
  { c: 'src/pages/wisata/detail/DetailContainer.tsx', tag: '<SectionTestimoni ' },
  { c: 'src/pages/marketplace/toko/detail/DetailTokoContainer.tsx', tag: '<SectionUlasanToko ' },
  { c: 'src/pages/marketplace/produk/detail/DetailProdukContainer.tsx', tag: '<SectionTestimoniProduk ' },
  { c: 'src/pages/penginapan/detail/DetailContainer.tsx', tag: '<SectionUlasanReview ' }
];

containers.forEach(({c, tag}) => {
   if (!fs.existsSync(c)) {
      console.log('Not found container:', c);
      return;
   }
   let content = fs.readFileSync(c, 'utf8');
   
   // Replace instance without onWriteReview
   if (content.includes(tag) && !content.includes(tag + 'onWriteReview')) {
     const regex = new RegExp(`(${tag}[^\>]*?)\\s*\\/\\>`, 'g');
     content = content.replace(regex, (match) => {
        if (match.includes('onWriteReview')) return match;
        return match.replace('/>', ' onWriteReview={() => setIsReviewOpen(true)} />');
     });
   }

   fs.writeFileSync(c, content);
   console.log('Update container ', c);
});
