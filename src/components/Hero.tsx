import React from 'react';
import { ChevronRight, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenRegister: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenRegister, onNavigate }) => {
  return (
    <section 
      id="home" 
      className="islamic-pattern relative pt-28 pb-14 md:pt-36 md:pb-20 lg:pt-40 lg:pb-24 overflow-hidden"
    >
      {/* Decorative Background Circles */}
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-emerald-100/20 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-40 w-96 h-96 rounded-full bg-amber-100/15 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Content - Column 1 */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <p lang="ar" dir="rtl" className="font-serif text-xl sm:text-2xl text-emerald-900/80 tracking-wide">
              بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
            </p>
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-900/10 text-emerald-900 text-[10px] font-bold uppercase tracking-widest animate-fade-in mx-auto lg:mx-0">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>Sesi Pengajian Al-Quran 2026 Kini Dibuka</span>
            </div>

            {/* Main Headline */}
            <h1 id="hero-headline" className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-sans font-extrabold text-emerald-900 leading-[1.1] tracking-tight">
              Belajar Al-Quran Dalam <br className="hidden md:inline" />
              <span className="text-amber-600 italic font-serif font-semibold">Selesa & Tersusun</span> <br className="hidden md:inline" />
              dan Membina Keyakinan
            </h1>

            {/* Subheadline */}
            <p id="hero-subheadline" className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans">
              Program pembelajaran Al-Quran untuk kanak-kanak, remaja dan dewasa dengan bimbingan tenaga pengajar yang sabar dan berpengalaman.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-3">
              <button
                id="btn-hero-register"
                onClick={onOpenRegister}
                className="w-full sm:w-auto bg-emerald-900 hover:bg-emerald-850 text-white font-bold px-8 py-4 rounded-full shadow-lg shadow-emerald-950/15 transition-all duration-200 text-sm flex items-center justify-center gap-2 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <span>Daftar Sebagai Pelajar</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              
              <button
                id="btn-hero-programs"
                onClick={() => onNavigate('programs')}
                className="w-full sm:w-auto bg-transparent hover:bg-emerald-50/20 text-emerald-900 font-bold px-8 py-4 rounded-full border-2 border-emerald-900 transition-all duration-200 text-sm flex items-center justify-center cursor-pointer"
              >
                Lihat Program
              </button>
            </div>

          </div>

          {/* Classroom Suasana Image - Column 2 */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Rounded Frame */}
              <div className="islamic-arch relative overflow-hidden shadow-xl border-4 border-white ring-1 ring-amber-700/30 aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] group bg-emerald-950">
                <img 
                  id="hero-classroom-img"
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80" 
                  alt="Suasana Pengajian Al-Quran Moden di Delta Aqsa" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay with brand signature tag */}
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/60 via-transparent to-transparent pointer-events-none" />
                
                <div className="absolute bottom-0 inset-x-0 px-6 py-5 text-white bg-gradient-to-t from-emerald-950/90 to-transparent">
                  <span className="block text-[10px] uppercase tracking-[0.25em] text-amber-300 font-bold">Ilmu • Adab • Amal</span>
                  <span className="block font-serif text-lg mt-1">Membina jiwa berpandukan wahyu</span>
                </div>
              </div>

              {/* Decorative Frame Elements */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-amber-450 rounded-3xl -z-10 opacity-20 transform rotate-12 bg-amber-400" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
