import React from 'react';
import { Layers, Users, HeartHandshake, Home, Award, LineChart } from 'lucide-react';
import { useAppState } from '../StateContext';

export const Trust: React.FC = () => {
  const { stats } = useAppState();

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
    },
    {
      id: 'adv-4',
      icon: Home,
      title: 'Suasana Selesa & Kondusif',
      description: 'Bilik kuliah yang berhawa dingin sepenuhnya, bersih, tenang serta dilengkapi dengan meja, kerusi ergonomik dan kemudahan audio-visual.'
    },
    {
      id: 'adv-5',
      icon: Award,
      title: 'Sesuai Untuk Kanak-kanak & Dewasa',
      description: 'Mempunyai kurikulum yang tersusun mengikut kecenderungan kognitif dan fizikal mengikut peringkat usia pelajar.'
    },
    {
      id: 'adv-6',
      icon: LineChart,
      title: 'Perkembangan Boleh Dipantau',
      description: 'Sistem laporan prestasi bulanan yang diserahkan kepada pelajar atau ibu bapa untuk meneliti kelancaran serta aspek tajwid.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-emerald-900 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-900/10">
            Kecemerlangan Pengajian
          </span>
          <h2 id="trust-title" className="text-3xl md:text-4xl font-serif font-bold text-slate-900 leading-tight">
            Kenapa Belajar di <span className="text-emerald-900">DELTA AQSA?</span>
          </h2>
          <p className="text-slate-600 font-sans max-w-2xl mx-auto text-base">
            Kami komited menyediakan ruang terbaik untuk mempelajari kalam Allah dengan mengekalkan mutu didikan, keselesaan premis, dan nilai rohani yang murni.
          </p>
        </div>

        {/* 6 Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {advantages.map((adv) => {
            const IconComponent = adv.icon;
            return (
              <div 
                key={adv.id} 
                id={adv.id}
                className="group relative bg-[#FAF9F5] hover:bg-white p-8 rounded-2xl border border-stone-200/40 hover:border-emerald-900/20 hover:shadow-lg transition-all duration-300"
              >
                {/* Decorative border accent */}
                <div className="absolute top-0 left-0 w-full h-1.5 rounded-t-2xl bg-transparent group-hover:bg-emerald-900 transition-colors" />
                
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-900 group-hover:bg-emerald-900 group-hover:text-white transition-all duration-300 flex items-center justify-center mb-6">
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

        {/* Live Admin-Editable Statistics Area */}
        <div className="bg-emerald-900 rounded-3xl text-white p-8 md:p-12 shadow-md relative overflow-hidden">
          {/* Decorative shapes */}
          <div className="absolute -right-16 -top-16 w-48 h-48 rounded-full bg-emerald-855/30 bg-emerald-800/20" />
          <div className="absolute -left-16 -bottom-16 w-48 h-48 rounded-full bg-emerald-855/30 bg-emerald-800/20" />

          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-emerald-800/50">
            
            <div className="pt-0 flex flex-col justify-center">
              <span className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-amber-400 block mb-2">
                {stats.programsCount}
              </span>
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-emerald-100 uppercase block">
                Program Utama
              </span>
            </div>

            <div className="pt-6 lg:pt-0 flex flex-col justify-center">
              <span className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-amber-400 block mb-2">
                {stats.studentsCount}
              </span>
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-emerald-100 uppercase block">
                Pelajar Aktif
              </span>
            </div>

            <div className="pt-6 lg:pt-0 flex flex-col justify-center">
              <span className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-amber-400 block mb-2">
                {stats.teachersCount}
              </span>
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-emerald-100 uppercase block">
                Tenaga Pengajar
              </span>
            </div>

            <div className="pt-6 lg:pt-0 flex flex-col justify-center">
              <span className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-amber-400 block mb-2">
                {stats.sessionsCount}
              </span>
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-emerald-100 uppercase block">
                Sesi Mingguan
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
