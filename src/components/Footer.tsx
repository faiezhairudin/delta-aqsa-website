import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube, Clock, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenRegister: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenRegister }) => {
  
  const handleLogoClick = () => {
    onNavigate('home');
  };

  return (
    <footer id="contact" className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-12 font-sans relative overflow-hidden">
      
      {/* Subtle overlay accent */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-emerald-950/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-slate-800 pb-12 mb-12">
          
          {/* Column 1: Brand details (Lg size 5) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2 cursor-pointer" onClick={handleLogoClick}>
              <div className="bg-emerald-900 text-amber-500 p-2.5 rounded-xl flex items-center justify-center">
                <span className="font-bold text-lg tracking-wider font-serif">A</span>
              </div>
              <div>
                <span className="text-lg font-serif font-bold text-white tracking-tight">
                  DELTA <span className="text-emerald-500">AQSA</span>
                </span>
                <span className="text-[9px] text-emerald-400 tracking-wider font-semibold block uppercase">
                  Pusat Pengajian Al-Quran
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans">
              “Belajar Al-Quran, Membina Generasi, Menghidupkan Amal Jariah.” <br />
              DELTA AQSA komited menjadi jambatan ilmu wahyu bagi melahirkan generasi bertaqwa, celik huruf, dan berakhlak mulia melalui bimbingan tersusun dan kondusif.
            </p>

            {/* Social handles */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2.5 rounded-xl bg-slate-800 hover:bg-emerald-900 text-slate-400 hover:text-white transition-all" title="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-slate-800 hover:bg-emerald-900 text-slate-400 hover:text-white transition-all" title="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-slate-800 hover:bg-emerald-900 text-slate-400 hover:text-white transition-all" title="YouTube">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (Lg size 2) */}
          <div className="lg:col-span-2 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-500 block font-sans">Menu Navigasi</span>
            <ul className="space-y-2.5 text-xs sm:text-sm font-sans">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left"> Utama </button>
              </li>
              <li>
                <button onClick={() => onNavigate('programs')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left"> Program </button>
              </li>
              <li>
                <button onClick={() => onNavigate('schedule')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left"> Jadual Kelas </button>
              </li>
              <li>
                <button onClick={() => onNavigate('e-pembelajaran')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left"> Video Online </button>
              </li>
              <li>
                <button onClick={() => onNavigate('instructors')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left"> Tenaga Pengajar </button>
              </li>

              <li>
                <button onClick={() => onNavigate('infak')} className="hover:text-emerald-400 transition-colors cursor-pointer text-left"> Infak Kasih </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Operation Hours (Lg size 2) */}
          <div className="lg:col-span-2 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-500 block font-sans">Waktu Operasi</span>
            <ul className="space-y-2.5 text-xs text-slate-400 font-sans">
              <li className="flex gap-2">
                <Clock className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block text-slate-300">Isnin - Jumaat</span>
                  <span className="text-[11px]">5.00 Petang - 10.00 Malam</span>
                </div>
              </li>
              <li className="flex gap-2">
                <Clock className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block text-slate-300">Sabtu - Ahad</span>
                  <span className="text-[11px]">9.00 Pagi - 6.00 Petang</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Address (Lg size 3) */}
          <div className="lg:col-span-3 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-500 block font-sans">Hubungi Kami</span>
            <ul className="space-y-3.5 text-xs text-slate-400 font-sans">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Pusat Pengajian Al-Quran DELTA AQSA, No 12-1, Jalan Plumbum Q7/Q, Seksyen 7, 40000 Shah Alam, Selangor.
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="text-slate-300 font-semibold">+60 3-5524 9988</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="text-slate-300 hover:text-white block font-sans">info@deltaaqsa.edu.my</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Section: Copyrights & Privacy policy statement */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-sans">
          <p>© 2026 DELTA AQSA (Pusat Pengajian Al-Quran). Hak Cipta Terpelihara.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-emerald-400 transition-colors" onClick={(e) => { e.preventDefault(); }}>Polisi Privasi</a>
            <span>•</span>
            <span className="flex items-center gap-1">
              Dibina dengan penuh <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> untuk Ummah
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
