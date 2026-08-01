import React from 'react';
import { Target, Eye, Shield, Users, Compass } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const values = [
    {
      title: 'Pendidik Penyayang',
      desc: 'Kami meyakini pembelajaran Al-Quran yang berkesan bermula dengan kelembutan, kesabaran, dan motivasi berterusan.',
      icon: Users,
    },
    {
      title: 'Moden & Selesa',
      desc: 'Kemudahan fizikal lengkap dengan sistem bilik darjah berhawa dingin sepenuhnya bagi menjamin konsentrasi optimum.',
      icon: Compass,
    },
    {
      title: 'Amanah & Telus',
      desc: 'Setiap yuran dan infak disalurkan secara terbuka dan dilaporkan secara jujur bagi meluaskan jangkauan manfaat.',
      icon: Shield,
    }
  ];

  return (
    <section id="about" className="py-20 bg-[#FDFBF7] border-t border-b border-stone-200/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-emerald-900 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-900/10">
            Latar Belakang
          </span>
          <h2 id="about-title" className="text-3xl md:text-4xl font-serif font-bold text-slate-900 leading-tight">
            Mengenai DELTA AQSA
          </h2>
          <p className="text-slate-600 font-sans max-w-2xl mx-auto text-sm sm:text-base">
            Didorong oleh kesedaran untuk menghidupkan kecintaan terhadap kalam suci Allah SWT di kalangan masyarakat moden.
          </p>
        </div>

        {/* Vision & Mission row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          {/* Vision card */}
          <div className="bg-white p-8 rounded-3xl border border-stone-200/40 shadow-sm space-y-4 hover:border-emerald-900/10 hover:shadow-md transition-all duration-350">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-900 flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-slate-900">Visi Kami</h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans">
              Menjadi pusat rujukan dan pembelajaran Al-Quran bertaraf perdana yang memadukan keselesaan fizikal, silibus sistematik, dan kehangatan rohani bagi melahirkan generasi yang akrab dengan Al-Quran.
            </p>
          </div>

          {/* Mission card */}
          <div className="bg-white p-8 rounded-3xl border border-stone-200/40 shadow-sm space-y-4 hover:border-emerald-900/10 hover:shadow-md transition-all duration-350">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-slate-900">Misi Kami</h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans">
              Menyediakan ekosistem pengajian Al-Quran yang bebas tekanan, membimbing pelajar dari peringkat asas ke arah kefasihan tajwid, meluaskan tadabbur ayat, serta membuka peluang infak jariah yang telus untuk manfaat ummah.
            </p>
          </div>

        </div>

        {/* Pillars Grid */}
        <div className="text-center mb-8">
          <span className="text-xs font-bold text-stone-400 uppercase tracking-widest block">Teras Nilai Kami</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-stone-200/40 text-center space-y-3 hover:border-emerald-900/10 hover:-translate-y-1 transition-all duration-300 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-900 flex items-center justify-center mx-auto">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="text-base font-serif font-bold text-slate-900">{val.title}</h4>
                <p className="text-xs text-stone-500 leading-relaxed font-sans">{val.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
