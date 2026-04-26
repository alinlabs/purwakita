import React, { useState, useEffect } from 'react';

export const PriceInput = ({ value, onChange, placeholder }: { value: any, onChange: (val: any) => void, placeholder?: string }) => {
  const formatNumber = (val: string | number) => {
    if (val === undefined || val === null || val === '') return '';
    // remove non-digits
    const num = String(val).replace(/\D/g, '');
    // format with dot separators
    return num.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  const [displayValue, setDisplayValue] = useState(formatNumber(value));

  useEffect(() => {
    setDisplayValue(formatNumber(value));
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, '');
    setDisplayValue(formatNumber(rawValue));
    onChange(rawValue); // pass raw number string
  };

  return (
    <div className="relative flex items-center">
      <span className="absolute left-3.5 text-slate-500 font-bold">Rp.</span>
      <input
        type="text"
        value={displayValue}
        onChange={handleChange}
        className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-4 focus:ring-purwa-green/10 focus:border-purwa-green outline-none transition-all text-slate-700 placeholder:text-slate-400 font-medium text-right"
        placeholder={placeholder || '0'}
      />
    </div>
  );
};
