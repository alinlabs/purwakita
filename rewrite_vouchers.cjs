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
  
  // Replace imports
  if (!content.includes('VoucherModal')) {
     content = content.replace(/import \{ cn \} from '([^']+)'/, "import { cn } from '$1';\nimport VoucherModal from '../../../components/DetailPages/shared/VoucherModal';");
     // Produk might have different relative path for utils.
     // Let's just append it after React
     if (!content.includes('import VoucherModal from')) {
        content = content.replace(/import React, \{ useState \} from 'react';/, "import React, { useState } from 'react';\nimport VoucherModal from '../../../../components/DetailPages/shared/VoucherModal';");
     }
  }

  // Find the exact name of the prop (event, kuliner, penginapan, dll) by matching interface SectionVoucher(.*?)\(
  
  // Then we can just manually rewrite the entire JSX return statement, since it's the exact same structure!
  // It starts with `return (` and ends at the end of the file `}`
  
  const returnIndex = content.indexOf('return (');
  const jsxStart = content.substring(0, returnIndex);
  
  const newJsx = `return (
    <div className="relative group transition-all duration-500 w-full mb-0 lg:mb-0">
      <div className={cn(
        "flex",
        voucherList.length > 1 ? "overflow-x-auto gap-4 snap-x snap-mandatory hide-scrollbar pb-4" : "flex-col gap-4"
      )}>
        {voucherList.map((voucher, index) => (
           <div 
             key={index} 
             onClick={() => setSelectedVoucher(voucher)}
             className={cn(
               "bg-[#cc0000] text-white rounded-[2rem] overflow-hidden flex flex-col md:flex-row relative cursor-pointer hover:shadow-lg transition-all shrink-0 snap-center",
               voucherList.length > 1 ? "w-[90%] md:w-full" : "w-full"
             )}
           >
             <div className="p-6 md:p-8 flex-1 flex flex-col justify-center">
               <h4 className="text-xl md:text-2xl font-extrabold mb-3 leading-tight text-white">{voucher.judul}</h4>
               
               <div className="flex flex-wrap items-center gap-3 mt-auto">
                 <span className="text-3xl font-black text-[#ffcc00]">
                   {typeof voucher.potongan === 'number' ? \`Rp \${voucher.potongan.toLocaleString('id-ID')}\` : voucher.potongan || ''}
                 </span>
                 <span className="bg-[#ffcc00] text-[#cc0000] px-2.5 py-1 rounded-md text-xs font-bold tracking-wider uppercase">
                   Potongan
                 </span>
               </div>
             </div>
             
             {/* Divider Dashed */}
             <div className="border-l-2 border-dashed border-white/40 hidden md:block"></div>
             <div className="border-t-2 border-dashed border-white/40 md:hidden w-full h-0"></div>
             
             <div className="p-6 md:p-8 bg-[#b30000] flex flex-col justify-center items-center gap-3" onClick={(e) => { e.stopPropagation(); setSelectedVoucher(voucher); }}>
                <button className="w-full max-w-[160px] bg-[#ffcc00] hover:bg-[#ffdb4d] text-[#cc0000] font-extrabold py-3 px-6 rounded-xl transition-colors mt-2 text-sm shadow-sm ring-2 ring-transparent focus:ring-[#ffcc00]/50">
                  Lihat Detail
                </button>
             </div>
           </div>
        ))}
      </div>

      <VoucherModal 
        isOpen={selectedVoucher !== null} 
        onClose={() => setSelectedVoucher(null)} 
        voucher={selectedVoucher} 
      />
    </div>
  );
}
`;
  
  fs.writeFileSync(f, jsxStart + newJsx);
  console.log('Updated ' + f);
});
