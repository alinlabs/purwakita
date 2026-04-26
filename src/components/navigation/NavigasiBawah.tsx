import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface BottomNavigationProps {
  navItems: { to: string; icon: any; label: string }[];
}

export function NavigasiBawah({ navItems }: BottomNavigationProps) {
  return (
    <nav className="md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200/50 fixed bottom-0 w-full z-50 pb-safe shadow-[0_-4px_25px_-4px_rgba(0,0,0,0.06)] transition-colors duration-300">
      <div className="flex justify-around items-center h-14 px-2">
        {navItems.map((item) => {
          if (item.to === '/ai') {
            return (
              <div key={item.to} className="relative -top-4 flex flex-col items-center justify-center w-[20%]">
                <NavLink
                  to={item.to}
                  className="flex flex-col items-center justify-center w-[52px] h-[52px] bg-gradient-to-br from-[#2D1F16] to-[#4A3728] rounded-full shadow-[0_4px_15px_rgba(45,31,22,0.3)] border-2 border-white transition-transform active:scale-95 z-10"
                >
                  <img src="/images/nara-ai-logo-icon-white.png" alt="Nara AI" className="w-6 h-6 object-contain drop-shadow-md" referrerPolicy="no-referrer" />
                </NavLink>
                <span className="absolute -bottom-3 text-[9px] font-semibold text-slate-500 whitespace-nowrap">Tanya Nara</span>
              </div>
            );
          }

          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "flex flex-col items-center justify-center w-[20%] h-full space-y-[2px] transition-colors relative mt-1",
                  isActive ? "text-[#5C4C3C] drop-shadow-sm" : "text-slate-400 hover:text-slate-600"
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                  <span className="text-[9px] font-semibold">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
