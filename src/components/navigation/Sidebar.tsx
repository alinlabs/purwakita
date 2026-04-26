import { NavLink, useNavigate } from 'react-router-dom';
import { X, ChevronDown, Info, HelpCircle, ShieldCheck, Settings, LogIn, LogOut, ChevronRight, Bell } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';

interface DropdownItem {
  to: string;
  label: string;
  icon?: any;
}

interface NavItem {
  to: string;
  icon: any;
  label: string;
  dropdown?: DropdownItem[];
}

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
}

export function Sidebar({ isOpen, onClose, navItems }: SidebarProps) {
  const [openDropdowns, setOpenDropdowns] = useState<string[]>([]);
  const { user, isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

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

  const toggleDropdown = (label: string, e: React.MouseEvent) => {
    e.preventDefault();
    setOpenDropdowns(prev => prev.includes(label) ? prev.filter(l => l !== label) : [...prev, label]);
  };

  const footerItems = [
    { to: '/settings', icon: Settings, label: 'Pengaturan' },
    { to: '/about', icon: Info, label: 'Tentang' },
    { to: '/help', icon: HelpCircle, label: 'Bantuan & FAQ' },
    { to: '/privacy', icon: ShieldCheck, label: 'Syarat & Kebijakan' },
  ];

  return (
    <>
      {/* Overlay */}
      <div 
        className={cn(
          "fixed inset-0 bg-slate-900/60 z-[60] backdrop-blur-sm transition-all duration-300",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      {/* Drawer */}
      <div className={cn(
        "fixed top-0 right-0 h-full w-[75vw] max-w-sm sm:w-80 bg-white z-[70] transform transition-transform duration-500 flex flex-col shadow-2xl overflow-hidden ease-[cubic-bezier(0.16,1,0.3,1)]",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}>
        {/* Header containing logo and user info */}
        <div className="flex-shrink-0 pt-6 pb-4 px-5 border-b border-slate-100 relative bg-slate-50/50">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <img src="/images/purwakita-logo-icon-brown.png" alt="Purwakita Icon" className="w-9 h-9 object-contain" />
              <img src="/images/purwakita-logo-text-brown.png" alt="Purwakita Text" className="h-5 drop-shadow-sm object-contain" />
            </div>
            <div className="flex items-center gap-1">
              <button 
                onClick={() => { onClose(); navigate('/notifikasi'); }}
                className="p-2 relative text-slate-400 hover:text-slate-800 hover:bg-slate-200/50 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purwa-green/30"
              >
                <Bell size={20} strokeWidth={2.5}/>
                {/* Optional notification badge could go here */}
                {/* <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span> */}
              </button>
              <button 
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-200/50 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purwa-green/30"
              >
                <X size={20} strokeWidth={2.5}/>
              </button>
            </div>
          </div>
          
          {isLoggedIn ? (
            <NavLink to={user?.role === 'admin' ? '/admin/dashboard' : '/profile'} className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md hover:border-slate-200 transition-all group" onClick={onClose}>
              <div className="relative shrink-0">
                <img src={user?.avatar || "https://i.pravatar.cc/150?u=user"} alt="User" className="w-12 h-12 rounded-full object-cover border border-slate-200/60 shadow-sm" />
                <div className="absolute bottom-0.5 right-0.5 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
              <div className="overflow-hidden flex-1">
                <p className="text-sm font-bold text-slate-800 truncate leading-tight group-hover:text-purwa-primary transition-colors">{user?.name}</p>
                <p className="text-xs text-slate-500 font-medium truncate mt-0.5" style={{ fontSize: '11px' }}>
                  {user?.role === 'admin' ? 'Masuk ke Admin Panel' : 'Lihat Profil'}
                </p>
              </div>
              <ChevronRight size={18} className="text-slate-300 group-hover:text-slate-400" />
            </NavLink>
          ) : (
            <button 
              onClick={() => { onClose(); navigate('/login'); }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#5C4C3C] hover:bg-[#4A3D30] text-white rounded-xl transition-all font-semibold shadow-sm hover:shadow relative overflow-hidden"
            >
              <LogIn size={18} strokeWidth={2.5} />
              <span>Masuk / Daftar</span>
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:animate-shimmer" />
            </button>
          )}
        </div>

        {/* Scrollable Navigation */}
        <div className="flex-1 overflow-y-auto w-full hide-scrollbar overscroll-contain">
          
          {/* Main Links */}
          <nav className="p-3 space-y-1">
            {navItems.map((item) => {
              const hasDropdown = !!item.dropdown;
              const isDropdownOpen = openDropdowns.includes(item.label);

              return (
                <div key={item.label} className="w-full">
                  {item.to === '#' || hasDropdown ? (
                  <button
                      onClick={(e) => hasDropdown ? toggleDropdown(item.label, e) : undefined}
                      className={cn(
                        "w-full flex items-center justify-between px-3 py-3 rounded-xl transition-all duration-200 outline-none text-left",
                        isDropdownOpen 
                          ? "bg-slate-50 shadow-sm ring-1 ring-slate-100" 
                          : "hover:bg-slate-50 hover:text-purwa-primary"
                      )}
                  >
                      <div className="flex items-center gap-3.5">
                        <div className={cn(
                          "flex items-center justify-center transition-colors",
                          isDropdownOpen ? "text-purwa-primary" : "text-slate-400"
                        )}>
                          <item.icon size={22} strokeWidth={2.2} />
                        </div>
                        <span className={cn(
                          "font-semibold text-sm",
                          isDropdownOpen ? "text-purwa-primary" : "text-slate-700"
                        )}>{item.label}</span>
                      </div>
                      {hasDropdown && (
                        <ChevronDown size={18} className={cn("transition-transform duration-300 ease-out text-slate-400", isDropdownOpen && "rotate-180 text-purwa-primary")} />
                      )}
                  </button>
                  ) : (
                    <NavLink
                      to={item.to}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn(
                          "w-full flex items-center gap-3.5 px-3 py-3 rounded-xl transition-all duration-200 outline-none",
                          isActive 
                            ? "bg-purwa-green/10 text-purwa-primary ring-1 ring-purwa-green/20 font-semibold" 
                            : "text-slate-700 font-medium hover:bg-slate-50 hover:text-purwa-primary"
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <div className={cn(
                            "flex items-center justify-center transition-colors",
                            isActive ? "text-purwa-primary" : "text-slate-400"
                          )}>
                            <item.icon size={22} strokeWidth={2.2} />
                          </div>
                          <span>{item.label}</span>
                        </>
                      )}
                    </NavLink>
                  )}

                  {/* Enhanced Dropdown Menu with Icons and Smooth Height Animation */}
                  {hasDropdown && (
                    <div 
                      className={cn(
                        "grid transition-all duration-300 ease-in-out mt-1",
                        isDropdownOpen ? "grid-rows-[1fr] opacity-100 mb-2" : "grid-rows-[0fr] opacity-0 mb-0"
                      )}
                    >
                      <div className="overflow-hidden">
                        <div className="pl-5 pr-2 py-1 space-y-1 relative w-full">
                          {/* Continuous Left Line Indicator */}
                          <div className="absolute left-[34px] top-2 bottom-2 w-[2px] bg-slate-100/80 rounded-full" />
                          
                          {item.dropdown!.map((subItem) => (
                            <NavLink
                              key={subItem.label}
                              to={subItem.to}
                              onClick={onClose}
                              className={({ isActive }) => cn(
                                "flex items-center gap-3 py-2.5 px-3 ml-6 rounded-lg transition-all duration-200 text-sm",
                                isActive 
                                  ? "text-purwa-primary bg-purwa-green/5 font-semibold" 
                                  : "text-slate-600 font-medium hover:bg-slate-50 hover:text-purwa-primary"
                              )}
                            >
                              {subItem.icon && <subItem.icon size={16} strokeWidth={2.5} className="shrink-0 text-slate-400" />}
                              <span>{subItem.label}</span>
                            </NavLink>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
          
          <div className="mx-5 my-2 h-px bg-slate-100 round-full" />

          {/* Footer Links */}
          <nav className="p-3 pb-8 space-y-1">
            <h3 className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400/80 mb-2 mt-1">Pusat Informasi</h3>
            {footerItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) => cn(
                  "flex items-center gap-3.5 px-3 py-2.5 rounded-xl transition-all text-sm font-medium",
                  isActive 
                    ? "text-purwa-primary bg-purwa-green/10" 
                    : "text-slate-600 hover:bg-slate-50 hover:text-purwa-primary"
                )}
              >
                {({ isActive }) => (
                  <>
                    <div className={cn(
                      "flex items-center justify-center transition-colors shrink-0",
                      isActive ? "text-purwa-primary" : "text-slate-400"
                    )}>
                      <item.icon size={20} strokeWidth={2.2} />
                    </div>
                    <span className="truncate">{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
            
            {isLoggedIn && (
              <button
                onClick={() => { logout(); onClose(); navigate('/'); }}
                className="w-full flex items-center gap-3.5 px-3 py-2.5 mt-2 rounded-xl transition-all text-sm font-medium text-red-600 hover:bg-red-50"
              >
                <div className="flex items-center justify-center transition-colors shrink-0 text-red-500">
                  <LogOut size={20} strokeWidth={2.2} />
                </div>
                <span className="truncate text-left">Keluar</span>
              </button>
            )}
          </nav>
        </div>
      </div>
    </>
  );
}
