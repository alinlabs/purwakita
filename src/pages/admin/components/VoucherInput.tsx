import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

export const VoucherInput = ({ value, onChange, basePrice = 0 }: { value: any, onChange: (val: any) => void, basePrice?: string | number }) => {
  let items: any[] = [];
  if (Array.isArray(value)) {
    items = value;
  } else if (typeof value === 'string' && value) {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) {
        items = parsed;
      }
    } catch {}
  }

  const calculateDiscount = (potongan: string) => {
    if (!potongan) return 0;
    const price = Number(String(basePrice || 0).replace(/\D/g, ''));
    if (potongan.includes('%')) {
      const percentVal = parseFloat(potongan.replace('%', ''));
      if (isNaN(percentVal)) return 0;
      return Math.floor((percentVal / 100) * price);
    } else {
      return Number(potongan.replace(/\D/g, ''));
    }
  };

  const handleChange = (index: number, field: string, val: any) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: val };
    onChange(newItems);
  };

  const handleSyaratChange = (voucherIndex: number, syaratIndex: number, val: string) => {
    const newItems = [...items];
    const newSyarat = [...(newItems[voucherIndex].syarat || [])];
    newSyarat[syaratIndex] = val;
    newItems[voucherIndex] = { ...newItems[voucherIndex], syarat: newSyarat };
    onChange(newItems);
  };

  const handleAddSyarat = (voucherIndex: number) => {
     const newItems = [...items];
     newItems[voucherIndex] = { ...newItems[voucherIndex], syarat: [...(newItems[voucherIndex].syarat || []), ''] };
     onChange(newItems);
  };

  const handleRemoveSyarat = (voucherIndex: number, syaratIndex: number) => {
    const newItems = [...items];
    const newSyarat = [...(newItems[voucherIndex].syarat || [])];
    newSyarat.splice(syaratIndex, 1);
    newItems[voucherIndex] = { ...newItems[voucherIndex], syarat: newSyarat };
    onChange(newItems);
  };

  const handleAdd = () => onChange([...items, { id_voucher: null, judul: '', deskripsi: '', potongan: '', syarat: [''], code_voucher: '' }]);
  const handleRemove = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    onChange(newItems);
  };

  return (
    <div className="space-y-4 w-full mt-2">
      {items.map((item, index) => (
        <div key={index} className="relative pb-6 mb-6 border-b border-slate-100 last:border-0 last:pb-0 last:mb-0">
          <div className="flex justify-between items-center mb-3">
            <span className="font-semibold text-sm text-slate-700 font-mono">Voucher #{index + 1}</span>
            <button 
              type="button" 
              onClick={() => handleRemove(index)}
              className="text-rose-500 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-2 py-1 rounded text-xs font-semibold flex items-center gap-1 transition-colors"
            >
              <Trash2 size={14} /> Hapus
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">ID Voucher (Opsional)</label>
                <input type="text" value={item.id_voucher || ''} onChange={(e) => handleChange(index, 'id_voucher', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" placeholder="Biarkan kosong agar Auto" />
             </div>
             <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Kode Voucher</label>
                <input type="text" value={item.code_voucher || item.kode_voucher || ''} onChange={(e) => handleChange(index, 'code_voucher', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" placeholder="Contoh: PROMO2024" />
             </div>
             <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Judul Diskon</label>
                <input type="text" value={item.judul || ''} onChange={(e) => handleChange(index, 'judul', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" placeholder="Contoh: Diskon Akhir Tahun" />
             </div>
             <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Potongan</label>
                <input type="text" value={item.potongan || ''} onChange={(e) => handleChange(index, 'potongan', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" placeholder="Contoh: 20% atau Rp 50.000" />
                {item.potongan && (
                  <p className="text-[11px] text-slate-500 mt-1 font-medium">
                    Jumlah potongan senilai Rp. {calculateDiscount(String(item.potongan)).toLocaleString('id-ID')}
                  </p>
                )}
             </div>
             
             <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Deskripsi</label>
                <textarea rows={2} value={item.deskripsi || ''} onChange={(e) => handleChange(index, 'deskripsi', e.target.value)} className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" placeholder="Deskripsi voucher..." />
             </div>

             <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-2">Syarat & Ketentuan</label>
                <div className="space-y-2">
                  {(Array.isArray(item.syarat) ? item.syarat : []).map((sy, sIdx) => (
                    <div key={sIdx} className="flex gap-2">
                      <input 
                        type="text" 
                        value={sy} 
                        onChange={(e) => handleSyaratChange(index, sIdx, e.target.value)} 
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" 
                        placeholder={`Syarat ke-${sIdx + 1}...`} 
                      />
                      <button 
                        type="button" 
                        onClick={() => handleRemoveSyarat(index, sIdx)}
                        className="p-3 mt-1 text-rose-500 bg-white border border-slate-200 hover:bg-rose-50 hover:border-rose-200 rounded-xl transition-colors shrink-0"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                  <button 
                    type="button"
                    onClick={() => handleAddSyarat(index)}
                    className="w-full py-2.5 flex items-center justify-center gap-1.5 border-2 border-dashed border-slate-200 rounded-xl text-sm font-semibold text-slate-500 hover:text-purwa-green hover:border-purwa-green hover:bg-purwa-green/5 transition-all bg-white"
                  >
                    <Plus size={14} /> Tambah Syarat
                  </button>
                </div>
             </div>
          </div>
        </div>
      ))}
      <button 
        type="button"
        onClick={handleAdd}
        className="w-full py-3 flex items-center justify-center gap-2 border-2 border-dashed border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:text-purwa-green hover:border-purwa-green hover:bg-purwa-green/5 transition-all mt-4 bg-white"
      >
        <Plus size={16} /> Tambah Voucher Baru
      </button>
    </div>
  );
};
