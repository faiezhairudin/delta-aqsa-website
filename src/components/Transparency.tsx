import React from 'react';
import { useAppState } from '../StateContext';
import { ShieldCheck, HeartHandshake, Lightbulb, GraduationCap, Brush, Wrench, Coins } from 'lucide-react';

export const Transparency: React.FC = () => {
  const { infakGoal, infakCurrent, infakTransactions } = useAppState();

  // Allocation categories with icons
  const allocations = [
    {
      label: 'Elaun Tenaga Pengajar',
      desc: 'Membiayai saguhati bulanan guru berkelayakan yang mencurahkan masa mendidik.',
      icon: GraduationCap,
      color: 'bg-emerald-50 text-emerald-900'
    },
    {
      label: 'Penyelenggaraan Premis',
      desc: 'Memastikan ruang solat, tandas dan bilik kuliah sentiasa dibersihkan dan dipulihara.',
      icon: Wrench,
      color: 'bg-indigo-50 text-indigo-900'
    },
    {
      label: 'Elektrik dan Utiliti',
      desc: 'Membiayai bil elektrik sistem pendingin hawa dan utiliti asas demi keselesaan mutlak.',
      icon: Lightbulb,
      color: 'bg-amber-50 text-amber-650'
    },
    {
      label: 'Bahan Pembelajaran',
      desc: 'Mencetak buku nota tajwid, kad perkataan Arab dan kertas bimbingan secara percuma.',
      icon: HeartHandshake,
      color: 'bg-rose-50 text-rose-900'
    },
    {
      label: 'Penambahbaikan Kelas',
      desc: 'Menaik taraf sistem pembesar suara, projektor pengajaran visual, dan hiasan.',
      icon: Brush,
      color: 'bg-sky-50 text-sky-900'
    },
    {
      label: 'Tajaan Pelajar Yang Memerlukan',
      desc: 'Membolehkan anak yatim dan asnaf belajar Al-Quran tanpa bayaran yuran bulanan.',
      icon: Coins,
      color: 'bg-purple-50 text-purple-900'
    }
  ];

  const percent = Math.min(100, Math.round((infakCurrent / infakGoal) * 100));

  return (
    <section id="transparency" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-emerald-900 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-900/10 inline-flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-900" />
            <span>Ketelusan Kewangan</span>
          </span>
          <h2 id="transparency-title" className="text-3xl md:text-4xl font-serif font-bold text-slate-900 leading-tight">
            Kemana Wang Infak Anda Disalurkan?
          </h2>
          <p className="text-slate-600 font-sans max-w-2xl mx-auto text-sm sm:text-base">
            Setiap ringgit sumbangan anda diuruskan secara amanah, telus dan dipantau rapi. Kami membahagikan dana kepada keperluan utama berikut.
          </p>
        </div>

        {/* Outer Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Allocation Grid - Column 1 */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {allocations.map((alloc, idx) => {
              const IconComponent = alloc.icon;
              return (
                <div 
                  key={idx} 
                  className="bg-[#FAF9F5] p-6 rounded-2xl border border-stone-200/40 hover:bg-white hover:shadow-md hover:border-emerald-900/10 transition-all duration-300 flex gap-4"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${alloc.color}`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-bold text-slate-800 font-sans leading-snug">{alloc.label}</h4>
                    <p className="text-xs text-stone-500 leading-relaxed font-sans">{alloc.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Goal Progress Bar Dashboard - Column 2 */}
          <div className="lg:col-span-5 bg-gradient-to-br from-emerald-900 to-emerald-950 text-white rounded-3xl p-8 shadow-xl shadow-emerald-950/20 space-y-8 relative overflow-hidden">
            
            {/* Ambient pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 blur-xl pointer-events-none" />

            <div className="space-y-2">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-widest block">Tabung Operasi Bulanan</span>
              <h3 className="text-xl sm:text-2xl font-serif font-bold leading-tight">
                Sasaran & Dana Semasa
              </h3>
            </div>

            {/* Financial meter */}
            <div className="space-y-4">
              <div className="flex justify-between items-end text-sm">
                <div>
                  <span className="text-emerald-200 block text-xs">Komitmen Infak Semasa</span>
                  <span className="text-2xl sm:text-3xl font-serif font-bold text-amber-400">
                    RM {infakCurrent.toLocaleString('ms-MY')}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-emerald-200 block text-xs">Sasaran Operasi</span>
                  <span className="text-sm font-semibold text-emerald-100 block">
                    RM {infakGoal.toLocaleString('ms-MY')}
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="space-y-2">
                <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden border border-white/5">
                  <div 
                    id="infak-progress-bar"
                    style={{ width: `${percent}%` }}
                    className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full transition-all duration-1000"
                  />
                </div>
                <div className="flex justify-between text-[11px] text-emerald-200">
                  <span>{percent}% Berjaya Ditampung</span>
                  <span>RM {(infakGoal - infakCurrent > 0 ? infakGoal - infakCurrent : 0).toLocaleString('ms-MY')} Diperlukan Lagi</span>
                </div>
              </div>
            </div>

            {/* Statement text */}
            <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed font-sans border-t border-white/10 pt-5">
              “Laporan ringkas penggunaan dana akan dikemas kini secara berkala.” Sumbangan anda membolehkan DELTA AQSA terus bersaing menyedia prasarana terbaik demi keselesaan penuntut kalamullah.
            </p>

            {/* Dynamic recent transaction feed */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <span className="text-[10px] uppercase tracking-wider text-emerald-200 block font-bold">Log Sumbangan Terkini</span>
              
              <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {infakTransactions.slice(0, 3).map((tx) => (
                  <div key={tx.id} className="flex justify-between items-center text-[11px] bg-white/5 hover:bg-white/10 p-2 rounded-xl transition-all border border-white/5">
                    <div>
                      <span className="font-semibold block text-slate-100">{tx.contributorName}</span>
                      <span className="text-emerald-300 block text-[9px]">{tx.target} ({tx.type})</span>
                    </div>
                    <span className="font-bold text-amber-300 font-serif">+ RM {tx.amount}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
