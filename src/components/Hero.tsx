import React from 'react';
import { Heart, ChevronRight, Sparkles, BookOpen, Users } from 'lucide-react';

interface HeroProps {
  onOpenRegister: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenRegister, onNavigate }) => {
  return (
    <section 
      id="home" 
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-40 lg:pb-32 overflow-hidden bg-[#FDFBF7]"
    >
      {/* Decorative Background Circles */}
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-emerald-100/20 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-40 w-96 h-96 rounded-full bg-amber-100/15 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Content - Column 1 */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-900/10 text-emerald-900 text-[10px] font-bold uppercase tracking-widest animate-fade-in mx-auto lg:mx-0">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>Sesi Pengajian 2026 Kini Dibuka</span>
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

            {/* Secondary Soft Infak Trigger Link */}
            <div className="pt-4 text-center lg:text-left">
              <button
                id="link-hero-infak"
                onClick={() => onNavigate('infak')}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-900 hover:text-emerald-950 transition-colors cursor-pointer group bg-amber-50 hover:bg-amber-100/80 px-4 py-2 rounded-xl border border-amber-200/50"
              >
                <Heart className="w-4 h-4 text-rose-500 fill-rose-500 group-hover:scale-110 transition-transform" />
                <span>Sokong Operasi DELTA AQSA Melalui Infak Kasih</span>
              </button>
            </div>

            {/* Brand Pillars mini stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-stone-200/50 max-w-md mx-auto lg:mx-0">
              <div className="text-center lg:text-left">
                <span className="block text-xl sm:text-2xl font-serif font-bold text-emerald-900">100%</span>
                <span className="text-[11px] font-medium text-stone-500 uppercase tracking-wider block mt-1">Sabar & Bimbing</span>
              </div>
              <div className="text-center lg:text-left border-x border-stone-200/60 px-2">
                <span className="block text-xl sm:text-2xl font-serif font-bold text-emerald-900">Kecil</span>
                <span className="text-[11px] font-medium text-stone-500 uppercase tracking-wider block mt-1">Maksimum 15 Pelajar</span>
              </div>
              <div className="text-center lg:text-left">
                <span className="block text-xl sm:text-2xl font-serif font-bold text-emerald-900">Selesa</span>
                <span className="text-[11px] font-medium text-stone-500 uppercase tracking-wider block mt-1">Kelas Kondusif</span>
              </div>
            </div>

          </div>

          {/* Classroom Suasana Image - Column 2 */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Rounded Frame */}
              <div className="relative rounded-3xl overflow-hidden shadow-lg border border-stone-200/60 aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] group bg-emerald-950">
                <img 
                  id="hero-classroom-img"
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80" 
                  alt="Suasana Pengajian Al-Quran Moden di Delta Aqsa" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay with brand signature tag */}
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/60 via-transparent to-transparent pointer-events-none" />
                
                {/* Float Card Inside Image: Active Class Indicator */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-md border border-emerald-900/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-900">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-emerald-900 block uppercase tracking-wide">Paling Popular</span>
                      <span className="text-sm font-semibold text-slate-800 block">Kelas Tahsin Dewasa</span>
                    </div>
                  </div>
                  <div className="bg-amber-100 text-amber-900 text-[11px] font-bold px-2.5 py-1 rounded-lg">
                    Selesa
                  </div>
                </div>
              </div>

              {/* Little Floating Badge 2 */}
              <div className="absolute -top-5 -left-5 bg-amber-550 text-white font-bold px-4 py-2.5 rounded-2xl shadow-md border border-amber-500/30 flex items-center gap-2 transform -rotate-3 text-xs bg-amber-600">
                <Users className="w-4 h-4 text-white" />
                <span>Ustaz Penyabar & Sabar</span>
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
