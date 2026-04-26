const fs = require('fs');

const files = [
  'src/pages/acara/detail/SectionVoucherAcara.tsx',
  'src/pages/kuliner/detail/SectionVoucherKuliner.tsx',
  'src/pages/penginapan/detail/SectionVoucherPenginapan.tsx',
  'src/pages/wisata/detail/SectionVoucherWisata.tsx',
  'src/pages/marketplace/produk/detail/SectionVoucherProduk.tsx'
];

files.forEach(f => {
  if (!fs.existsSync(f)) return;
  let content = fs.readFileSync(f, 'utf8');
  content = content.replace(/;;/g, ';');
  
  if (f.includes('produk')) {
     content = content.replace(/from '\.\.\/\.\.\/\.\.\/components\/DetailPages\/shared\/VoucherModal'/, "from '../../../../components/DetailPages/shared/VoucherModal'");
  }
  
  fs.writeFileSync(f, content);
});
