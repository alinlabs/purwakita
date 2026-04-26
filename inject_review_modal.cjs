const fs = require('fs');
const glob = require('glob');

const containers = glob.sync('src/pages/**/detail/*Container.tsx');

containers.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');

  // Skip if ReviewModal is already imported
  if (content.includes('ReviewModal')) {
    // Make sure BoxTestimoni inside has onWriteReview mapped if the file uses BoxTestimoni
    const isReviewMethod = content.includes('setIsReviewOpen');
    if (isReviewMethod) {
       content = content.replace(/<BoxTestimoni (.*?) \/>/g, '<BoxTestimoni $1 onWriteReview={() => setIsReviewOpen(true)} />');
       content = content.replace(/<BoxTestimoni (.*?)>(\s*.*?\s*)<\/BoxTestimoni>/g, '<BoxTestimoni $1 onWriteReview={() => setIsReviewOpen(true)}>$2</BoxTestimoni>');
       
       // Handle case without props or just basic
       if (/^(\s*)<BoxTestimoni\s*\/>/m.test(content)) {
           content = content.replace(/^(\s*)<BoxTestimoni\s*\/>/m, '$1<BoxTestimoni onWriteReview={() => setIsReviewOpen(true)} />');
       }
       fs.writeFileSync(f, content);
    }
    console.log('Skipped ' + f + ', ReviewModal exists');
    return;
  }

  console.log('Injecting to ' + f);

  // 1. Add import
  const imports = content.match(/^import .*?;/mg);
  const lastImport = imports ? imports[imports.length - 1] : '';
  
  let importLevel = '../../../components/DetailPages/shared/ReviewModal';
  if (f.includes('toko') || f.includes('produk')) {
     importLevel = '../../../../components/DetailPages/shared/ReviewModal';
  }

  content = content.replace(lastImport, lastImport + `\nimport ReviewModal from '${importLevel}';`);

  // 2. Add State
  // find first state
  content = content.replace(/const \[([a-zA-Z]+)Data, set([a-zA-Z]+)Data\] = useState/m, "const [isReviewOpen, setIsReviewOpen] = useState(false);\n  const [$1Data, set$2Data] = useState");

  if (!content.includes('setIsReviewOpen')) {
       content = content.replace(/const \[loading, setLoading\] = useState\(true\);/, "const [loading, setLoading] = useState(true);\n  const [isReviewOpen, setIsReviewOpen] = useState(false);");
  }

  // 3. Add to DetailTopNavUpdater
  content = content.replace(/(<DetailTopNavUpdater[\s\S]*?)(\/?>)/, "$1 onReview={() => setIsReviewOpen(true)} $2");

  // 4. Update BoxTestimoni
  content = content.replace(/<BoxTestimoni (.*?) \/>/g, '<BoxTestimoni $1 onWriteReview={() => setIsReviewOpen(true)} />');
  content = content.replace(/<BoxTestimoni (.*?)>(\s*.*?\s*)<\/BoxTestimoni>/g, '<BoxTestimoni $1 onWriteReview={() => setIsReviewOpen(true)}>$2</BoxTestimoni>');

  // 5. Add Modal before closing fragment </>
  const dataVarMatch = content.match(/const \[([a-zA-Z]+Data), /);
  let dataVar = dataVarMatch ? dataVarMatch[1] : 'data';
  if (f.includes('gayahidup')) dataVar = 'data'; // sometimes called data

  const modalStr = `      <ReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        itemName={${dataVar}?.title || ${dataVar}?.name}
        itemImage={${dataVar}?.images?.[0] || ${dataVar}?.image}
      />
    </>
  );
}`;
  
  content = content.replace(/<\/>\n\s*\);\n\}/, modalStr);

  fs.writeFileSync(f, content);
});
