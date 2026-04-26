const fs = require('fs');

const f = 'src/pages/kuliner/detail/SectionDaftarMenu.tsx';
let c = fs.readFileSync(f, 'utf8');

if (!c.includes('import VoucherModal')) {
    c = c.replace(/import ResponsiveModal from '[^']+';/, "import ResponsiveModal from '../../../components/DetailPages/shared/ResponsiveModal';\nimport VoucherModal from '../../../components/DetailPages/shared/VoucherModal';");
}

let newContent = c.replace(/<ResponsiveModal[\s\S]*?<\/ResponsiveModal>/, `<VoucherModal \n        isOpen={selectedVoucher !== null}\n        onClose={() => setSelectedVoucher(null)}\n        voucher={selectedVoucher}\n      />`);

// Also change "Klaim" inline button to "Lihat Detail" and remove handleCopyVoucher logic usage.
newContent = newContent.replace(/<button[\s\S]*?onClick=\{\(e\) \=\> handleCopyVoucher\(code, e\)\}[\s\S]*?<\/button>/, `<button \n                           onClick={(e) => { e.stopPropagation(); setSelectedVoucher(voucher); }}\n                           className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-sm text-sm sm:text-base bg-amber-400 text-amber-950 hover:bg-amber-300"\n                         >\n                           Lihat Detail\n                         </button>`);

fs.writeFileSync(f, newContent);
console.log('Fixed ', f);
