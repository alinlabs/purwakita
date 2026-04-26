import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRupiah(number: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(number);
}

export function calculateCustomRating(item: any): number {
  const testimonialsRaw = item?.testimonials || item?.reviewsList || item?.testimoni;
  
  let testimonials = [];
  if (Array.isArray(testimonialsRaw)) {
    testimonials = testimonialsRaw;
  } else if (typeof testimonialsRaw === 'string') {
    try {
      testimonials = JSON.parse(testimonialsRaw);
    } catch(e) {}
  }

  if (Array.isArray(testimonials) && testimonials.length > 0) {
    let total = 0;
    let count = 0;
    
    for (const t of testimonials) {
      const r = Number(t.rating !== undefined ? t.rating : t.penilaian);
      if (!isNaN(r)) {
        total += r;
        count++;
      }
    }

    if (count > 0) {
      let rawAvg = total / count;
      // Round to 2 decimal places to avoid floating point precision issues
      rawAvg = Math.round(rawAvg * 100) / 100;
      
      const decimalPart = Math.floor(Math.abs(rawAvg * 100)) % 100;
      const secondDecDigit = decimalPart % 10;
      const firstDecDigit = Math.floor(decimalPart / 10);
      const baseVal = Math.floor(rawAvg) + (firstDecDigit / 10);

      // Rule: second decimal 1-5 -> treated as 0 (round down). 6-9 -> add 1 (round up)
      if (secondDecDigit >= 6) {
         return parseFloat((baseVal + 0.1).toFixed(1));
      } else {
         // for 0-5, just return the base
         return parseFloat(baseVal.toFixed(1));
      }
    }
  }

  return Number(item?.rating) || 0;
}
