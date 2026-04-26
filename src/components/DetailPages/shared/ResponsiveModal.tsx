import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '../../../lib/utils';

export interface ResponsiveModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidth?: string;
  className?: string; // Content container class
  footer?: React.ReactNode;
}

export default function ResponsiveModal({ 
  isOpen, 
  onClose, 
  title, 
  children,
  maxWidth = "max-w-lg", // allow max-w-2xl etc.
  className,
  footer
}: ResponsiveModalProps) {
  const [isRendered, setIsRendered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
      // Small timeout to allow render before transitioning opacity/transform
      requestAnimationFrame(() => requestAnimationFrame(() => setIsVisible(true)));
    } else {
      setIsVisible(false);
      // Wait for exit transition (e.g. 300ms) before unmounting
      const timer = setTimeout(() => setIsRendered(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.documentElement.classList.add('no-scroll');
    } else {
      document.documentElement.classList.remove('no-scroll');
    }
    return () => { 
      document.documentElement.classList.remove('no-scroll');
    };
  }, [isOpen]);

  if (!isRendered) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex min-h-screen items-end justify-center md:items-center">
      {/* Backdrop */}
      <div 
        className={cn(
          "fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300",
          isVisible ? "opacity-100" : "opacity-0"
        )}
        onClick={onClose}
      />
      
      {/* Modal / Bottom Sheet */}
      <div 
        className={cn(
          "relative w-full bg-white transition-all duration-300 ease-out flex flex-col max-h-[85vh] rounded-t-2xl md:rounded-3xl", // Common base & Height
          // Mobile: Bottom Sheet is implicitly styled by flex layout and parent `items-end`
          "pb-safe", 
          // Desktop: Centered Modal
          `md:h-auto md:w-auto md:min-w-[400px] ${maxWidth} md:max-h-[90vh] md:rounded-3xl`,
          // Transitions
          isVisible ? "translate-y-0 opacity-100 md:scale-100" : "translate-y-full opacity-0 md:translate-y-0 md:scale-95"
        )}
      >
        {/* Mobile Drag Handle */}
        <div className="w-full flex justify-center pt-3 pb-1 md:hidden">
          <div className="w-12 h-1.5 bg-slate-300 rounded-full" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-5 md:px-6 py-4 md:py-5 border-b border-slate-100 shrink-0">
          <h2 className="text-lg md:text-xl font-extrabold text-slate-900 tracking-tight">{title}</h2>
          <button 
            onClick={onClose}
            className="p-2 -mr-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition-colors focus:outline-none"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className={cn("overflow-y-auto px-5 md:px-6 py-4 md:py-6 overscroll-contain custom-scrollbar flex-1 flex flex-col", className)}>
          {children}
        </div>

        {/* Footer (Sticky Action Button) */}
        {footer && (
          <div className="px-5 md:px-6 py-4 border-t border-slate-100 bg-white shadow-[0_-4px_10px_rgba(0,0,0,0.05)] shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
