import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import { cn } from '../../lib/utils';

interface PhoneInputProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  required?: boolean;
}

const COUNTRY_CODES = [
  { code: '+62', country: 'ID', name: 'Indonesia' },
  { code: '+60', country: 'MY', name: 'Malaysia' },
  { code: '+65', country: 'SG', name: 'Singapore' },
  { code: '+1', country: 'US', name: 'United States' },
];

export function PhoneInput({ value, onChange, className, required }: PhoneInputProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCode, setSelectedCode] = useState(COUNTRY_CODES[0]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Format: 812-1234-1234
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let rawValue = e.target.value.replace(/\D/g, ''); // Remove non-digits
    
    // Auto-format
    let formatted = rawValue;
    if (rawValue.length > 3 && rawValue.length <= 7) {
      formatted = `${rawValue.slice(0, 3)}-${rawValue.slice(3)}`;
    } else if (rawValue.length > 7) {
      formatted = `${rawValue.slice(0, 3)}-${rawValue.slice(3, 7)}-${rawValue.slice(7, 12)}`;
    }
    
    onChange(formatted);
  };

  return (
    <div className={cn("relative flex items-center w-full bg-slate-50 border border-slate-200 rounded-xl focus-within:ring-2 focus-within:ring-purwa-green/20 focus-within:border-purwa-green transition-all", className)} ref={dropdownRef}>
      {/* Country Code Selector */}
      <button 
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 pl-4 pr-2 py-3 text-sm font-medium text-slate-700 hover:text-slate-900 focus:outline-none"
      >
        <span className="text-slate-500 w-4 h-4 mr-0.5"><Phone size={16} /></span>
        {selectedCode.code}
        <ChevronDown size={14} className={cn("text-slate-400 transition-transform", isOpen && "rotate-180")} />
      </button>

      <div className="h-5 w-px bg-slate-300 mx-1 flex-shrink-0" />

      {/* Input */}
      <input 
        type="tel"
        value={value}
        onChange={handlePhoneChange}
        placeholder="812-3456-7890"
        className="flex-1 bg-transparent border-none py-3 px-3 text-sm focus:outline-none focus:ring-0"
        required={required}
      />

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-slate-100 rounded-xl shadow-lg z-50 overflow-hidden">
          {COUNTRY_CODES.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => {
                setSelectedCode(item);
                setIsOpen(false);
              }}
              className={cn(
                "w-full flex items-center justify-between px-4 py-2.5 text-sm hover:bg-slate-50 transition-colors",
                selectedCode.code === item.code ? "bg-purwa-green/5 text-purwa-green" : "text-slate-700"
              )}
            >
              <span className="font-medium">{item.country}</span>
              <span className="text-slate-500 text-xs">{item.name} ({item.code})</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
