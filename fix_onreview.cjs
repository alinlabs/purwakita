const fs = require('fs');
const glob = require('glob');

const containers = glob.sync('src/pages/**/detail/*Container.tsx');

containers.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');

  // Fix messed up onReview cases
  content = content.replace(/onReview=\{\(\) => setIsReviewOpen\(true\)\}\s+onReview=\{\(\) \=\> setIsReviewOpen\(true\)\}/g, 'onReview={() => setIsReviewOpen(true)}');
  content = content.replace(/onReview=\{\(\) = onReview=\{\(\) => setIsReviewOpen\(true\)\} > window.alert\('.*?'\)\}/g, '');
  content = content.replace(/onReview=\{\(\) \=\> window\.alert\('.*?'\)\}/g, '');
  
  if (content.includes('onReview={() => setIsReviewOpen(true)}') && content.match(/onReview=/g) && content.match(/onReview=/g).length > 1) {
     content = content.replace(/onReview=\{\(\) \=\> setIsReviewOpen\(true\)\}\s*(onReview=\{[\s\S]*?\})/g, 'onReview={() => setIsReviewOpen(true)}');
  }
  
  // ensure we have exact one onReview for DetailTopNavUpdater
  const navMatch = content.match(/<DetailTopNavUpdater[\s\S]*?\/>/);
  if (navMatch) {
     let navStr = navMatch[0];
     if (!navStr.includes('onReview={() => setIsReviewOpen(true)}')) {
        navStr = navStr.replace('/>', '  onReview={() => setIsReviewOpen(true)}\n      />');
        content = content.replace(/<DetailTopNavUpdater[\s\S]*?\/>/, navStr);
     } else {
        // remove all other onReview duplicates in nav
        navStr = navStr.replace(/onReview=\{.*?\}/g, 'onReview={() => setIsReviewOpen(true)}');
        // remove multiple copies of exactly that
        navStr = navStr.replace(/(onReview=\{\(\) => setIsReviewOpen\(true\)\}\s*)+/g, 'onReview={() => setIsReviewOpen(true)}\n');
        content = content.replace(/<DetailTopNavUpdater[\s\S]*?\/>/, navStr);
     }
  }

  fs.writeFileSync(f, content);
});
