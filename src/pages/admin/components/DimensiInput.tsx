import React from 'react';

export const DimensiInput = ({ value, onChange }: { value: any, onChange: (val: any) => void }) => {
  let dimensi = { panjang: 0, tinggi: 0, lebar: 0 };
  
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    dimensi = { ...dimensi, ...value };
  } else if (typeof value === 'string' && value) {
    try {
      const parsed = JSON.parse(value);
      if (parsed && typeof parsed === 'object') {
        dimensi = { ...dimensi, ...parsed };
      }
    } catch {}
  }

  const handleChange = (field: string, val: number) => {
    onChange({ ...dimensi, [field]: val });
  };

  return (
    <div className="w-full mt-2">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm text-slate-600 mb-1.5 font-medium flex items-center justify-between">
            Panjang <span className="text-[10px] bg-slate-200 text-slate-500 px-1.5 py-0.5 rounded">cm</span>
          </label>
          <input 
            type="number" 
            min="0"
            value={dimensi.panjang || 0} 
            onChange={(e) => handleChange('panjang', Number(e.target.value))} 
            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" 
            placeholder="0" 
          />
        </div>
        
        <div>
          <label className="block text-sm text-slate-600 mb-1.5 font-medium flex items-center justify-between">
            Lebar <span className="text-[10px] bg-slate-200 text-slate-500 px-1.5 py-0.5 rounded">cm</span>
          </label>
          <input 
            type="number" 
            min="0"
            value={dimensi.lebar || 0} 
            onChange={(e) => handleChange('lebar', Number(e.target.value))} 
            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" 
            placeholder="0" 
          />
        </div>

        <div>
           <label className="block text-sm text-slate-600 mb-1.5 font-medium flex items-center justify-between">
            Tinggi <span className="text-[10px] bg-slate-200 text-slate-500 px-1.5 py-0.5 rounded">cm</span>
          </label>
          <input 
            type="number" 
            min="0"
            value={dimensi.tinggi || 0} 
            onChange={(e) => handleChange('tinggi', Number(e.target.value))} 
            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400" 
            placeholder="0" 
          />
        </div>
      </div>
    </div>
  );
};
