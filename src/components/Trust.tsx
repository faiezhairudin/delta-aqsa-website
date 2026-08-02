import React from 'react';
import { Layers, Users, HeartHandshake } from 'lucide-react';

export const Trust: React.FC = () => {
  const advantages = [
    {
      id: 'adv-1',
      icon: Layers,
      title: 'Pembelajaran Mengikut Tahap',
      description: 'Pelajar akan dinilai terlebih dahulu untuk diletakkan ke dalam kumpulan bacaan yang bersesuaian, dari Iqra asas sehinggalah tahsin bertajwid.'
    },
    {
      id: 'adv-2',
      icon: Users,
      title: 'Kelas Kecil & Lebih Fokus',
      description: 'Bilangan pelajar dihadkan (maksimum 10-15 orang) bagi membolehkan setiap individu menerima perhatian secukupnya daripada guru.'
    },
    {
      id: 'adv-3',
      icon: HeartHandshake,
      title: 'Guru Penyabar & Berpengalaman',
      description: 'Tenaga pengajar dilatih khusus dengan kaedah pengajaran yang tenang, harmoni, tidak terburu-buru, dan menyokong emosi pelajar.'
    }
  ];

  return (
    <section id="why-us" className="py-16 bg-[#F7F2E6] border-y border-amber-800/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title Section */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <span className="islamic-kicker inline-flex items-center gap-2 text-xs font-bold text-emerald-900 uppercase tracking-widest bg-white/70 px-3.5 py-1.5 rounded-full border border-amber-700/20">
            Kecemerlangan Pengajian
          </span>
          <h2 id="trust-title" className="text-3xl md:text-4xl font-serif font-bold text-slate-900 leading-tight">
            Kenapa Belajar di <span className="text-emerald-900">DELTA AQSA?</span>
          </h2>
          <p className="text-slate-600 font-sans max-w-2xl mx-auto text-base">
            Kami komited menyediakan ruang terbaik untuk mempelajari kalam Allah dengan mengekalkan mutu didikan, keselesaan premis, dan nilai rohani yang murni.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {advantages.map((adv) => {
            const IconComponent = adv.icon;
            return (
              <div 
                key={adv.id} 
                id={adv.id}
                className="islamic-card group relative bg-white/90 p-6 rounded-t-[2.75rem] rounded-b-2xl border-x border-b border-stone-200/60"
              >
                {/* Decorative border accent */}
                <div className="absolute top-0 left-0 w-full h-1.5 rounded-t-2xl bg-transparent group-hover:bg-emerald-900 transition-colors" />
                
                {/* Icon wrapper */}
                <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-900 flex items-center justify-center mb-5">
                  <IconComponent className="w-6 h-6" />
                </div>

                <h3 className="text-lg font-serif font-bold text-slate-900 mb-3 group-hover:text-emerald-900 transition-colors">
                  {adv.title}
                </h3>
                
                <p className="text-slate-600 text-sm leading-relaxed font-sans">
                  {adv.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
