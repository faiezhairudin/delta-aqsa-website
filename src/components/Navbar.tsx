import React, { useState, useEffect } from 'react';
import { Menu, X, ShieldAlert, BookOpen, GraduationCap, DollarSign, Calendar, HelpCircle, Phone, Info, Tv } from 'lucide-react';
import { useAppState } from '../StateContext';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onOpenRegister: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onOpenRegister }) => {
  const { isAdminMode, setAdminMode, notifications } = useAppState();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Utama', id: 'home', icon: BookOpen },
    { label: 'Program', id: 'programs', icon: GraduationCap },
    { label: 'Jadual Kelas', id: 'schedule', icon: Calendar },
    { label: 'Video Online', id: 'e-pembelajaran', icon: Tv },
    { label: 'Tenaga Pengajar', id: 'instructors', icon: GraduationCap },
    { label: 'Infak', id: 'infak', icon: DollarSign },
    { label: 'Tentang Kami', id: 'about', icon: Info },
    { label: 'Hubungi', id: 'contact', icon: Phone },
  ];


  const unreadNotifs = notifications.filter(n => !n.read).length;

  const handleItemClick = (id: string) => {
    setIsOpen(false);
    onNavigate(id);
  };

  return (
    <nav 
      id="main-navigation" 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#FDFBF7] shadow-sm py-3 border-b border-emerald-900/10' 
          : 'bg-[#FDFBF7]/90 md:bg-[#FDFBF7]/75 backdrop-blur-md py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Brand */}
          <div className="flex-shrink-0 flex items-center gap-2.5 cursor-pointer" onClick={() => handleItemClick('home')}>
            <div className="bg-emerald-900 text-amber-500 w-10 h-10 rounded-lg flex items-center justify-center shadow-sm">
              <span className="font-bold text-lg tracking-wider font-sans">Δ</span>
            </div>
            <div>
              <span className="text-lg font-extrabold tracking-tight text-slate-900 block font-sans">
                DELTA <span className="text-emerald-900">AQSA</span>
              </span>
              <span className="text-[9px] text-emerald-900/80 tracking-widest font-bold block uppercase">
                Pusat Pengajian Al-Quran
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handleItemClick(item.id)}
                className="px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-emerald-900 hover:bg-emerald-50/50 transition-all duration-200"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Action Area (Admin Mode Toggle + CTA Register Button) */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Admin Portal Shortcut Toggle */}
            <button
              id="admin-portal-toggle"
              onClick={() => setAdminMode(!isAdminMode)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide border transition-all duration-200 cursor-pointer ${
                isAdminMode 
                  ? 'bg-amber-600 text-white border-amber-500 shadow-sm' 
                  : 'bg-stone-100 text-stone-600 border-stone-200 hover:bg-stone-200'
              }`}
              title="Akses Sistem Pengurusan (Admin)"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>{isAdminMode ? 'Portal Pelajar' : 'Portal Admin'}</span>
              {unreadNotifs > 0 && (
                <span className="ml-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {unreadNotifs}
                </span>
              )}
            </button>

            <button
              id="btn-register-header"
              onClick={onOpenRegister}
              className="bg-emerald-900 hover:bg-emerald-850 text-white font-bold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider shadow-md hover:-translate-y-0.5 transition-all duration-250 cursor-pointer"
            >
              Daftar Pelajar
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              id="mobile-admin-toggle"
              onClick={() => setAdminMode(!isAdminMode)}
              className={`p-2 rounded-lg border text-stone-600 ${
                isAdminMode ? 'bg-amber-100 text-amber-800 border-amber-300' : 'bg-stone-100 border-stone-200'
              }`}
            >
              <ShieldAlert className="w-5 h-5" />
            </button>
            
            <button
              id="hamburger-menu-btn"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-stone-600 hover:text-emerald-700 hover:bg-emerald-50 transition-colors focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div id="mobile-menu" className="lg:hidden bg-[#FDFBF7] border-t border-stone-200 px-4 pt-3 pb-6 space-y-2 shadow-lg animate-in slide-in-from-top duration-200">
          <div className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-link-${item.id}`}
                onClick={() => handleItemClick(item.id)}
                className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wider text-slate-700 hover:text-emerald-900 hover:bg-emerald-50/50 transition-all"
              >
                <item.icon className="w-5 h-5 text-emerald-900/80" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
          <div className="pt-4 border-t border-stone-100 flex flex-col gap-3">
            <button
              id="btn-register-mobile"
              onClick={() => {
                setIsOpen(false);
                onOpenRegister();
              }}
              className="w-full text-center bg-emerald-900 hover:bg-emerald-850 text-white font-bold py-3.5 rounded-full text-xs uppercase tracking-wider shadow-md transition-colors"
            >
              Daftar Pelajar Baru
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
