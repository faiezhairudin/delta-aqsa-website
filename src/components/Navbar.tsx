import React, { useState, useEffect } from 'react';
import { Menu, X, BookOpen, GraduationCap, DollarSign, Calendar, Phone, Info } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onOpenRegister: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onOpenRegister }) => {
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
    { label: 'Tentang Kami', id: 'about', icon: Info },
    { label: 'Infak', id: 'infak', icon: DollarSign },
    { label: 'Hubungi', id: 'contact', icon: Phone },
  ];

  const handleItemClick = (id: string) => {
    setIsOpen(false);
    onNavigate(id);
  };

  return (
    <nav 
      id="main-navigation" 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#FCFAF4] shadow-sm py-3 border-b border-amber-700/20' 
          : 'bg-[#FCFAF4]/95 backdrop-blur-md py-4 border-b border-amber-700/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Brand */}
          <div className="flex-shrink-0 flex items-center gap-2.5 cursor-pointer" onClick={() => handleItemClick('home')}>
            <img
              src="/delta-aq-sar-logo.jpeg"
              alt="Logo DELTA AQ SAR"
              className="w-14 h-14 rounded-xl object-contain bg-white shadow-sm"
            />
            <div>
              <span className="text-lg font-extrabold tracking-tight text-slate-900 block font-sans">
                DELTA <span className="text-emerald-900">AQ SAR</span>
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
                className="px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-emerald-900 hover:bg-amber-50 transition-all duration-200"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden sm:flex items-center">
            <button
              id="btn-register-header"
              onClick={onOpenRegister}
              className="bg-emerald-900 hover:bg-emerald-850 text-white font-bold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider shadow-md hover:-translate-y-0.5 transition-all duration-250 cursor-pointer"
            >
              Daftar Pelajar
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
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
