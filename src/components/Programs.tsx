import React, { useState } from 'react';
import { Calendar, Users, DollarSign, CheckCircle2, ChevronRight, Sparkles, BookOpen, Clock } from 'lucide-react';
import { useAppState } from '../StateContext';
import { Program } from '../types';

interface ProgramsProps {
  onSelectProgram: (programId: string) => void;
}

export const Programs: React.FC<ProgramsProps> = ({ onSelectProgram }) => {
  const { programs, classes } = useAppState();
  const [selectedProgramDetail, setSelectedProgramDetail] = useState<Program | null>(null);

  return (
    <section id="programs" className="py-20 bg-[#FCFAF4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="islamic-kicker inline-flex items-center gap-2 text-xs font-bold text-emerald-900 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full border border-amber-700/20">
            Kurikulum Pengajian
          </span>
          <h2 id="programs-title" className="text-3xl md:text-4xl font-serif font-bold text-slate-900 leading-tight">
            Pilih Program Pengajian Al-Quran Anda
          </h2>
          <p className="text-slate-600 font-sans max-w-2xl mx-auto text-base">
            Kami menawarkan pelbagai modul khusus yang dirangka untuk semua peringkat umur bermula daripada mengenal huruf sehinggalah kefahaman tadabbur yang mendalam.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {programs.map((prog) => {
            // Calculate active spots remaining from classes linked to this program
            const linkedClasses = classes.filter(c => c.programId === prog.id);
            const totalCapacity = linkedClasses.reduce((acc, curr) => acc + curr.capacity, 0) || prog.capacity;
            const totalFilled = linkedClasses.reduce((acc, curr) => acc + curr.filled, 0) || prog.filled;
            const spotsRemaining = Math.max(0, totalCapacity - totalFilled);
            const isFull = spotsRemaining === 0;

            return (
              <div 
                key={prog.id}
                id={`program-card-${prog.id}`}
                className="islamic-card bg-white rounded-t-[3.5rem] rounded-b-3xl border-x border-b border-stone-200/50 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Visual Header Image */}
                <div className="relative h-56 sm:h-64 overflow-hidden bg-emerald-950 rounded-t-[3.35rem]">
                  <img 
                    src={prog.image} 
                    alt={prog.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle tint overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent" />
                  
                  {/* Status Badge inside image */}
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide shadow-sm flex items-center gap-1.5 ${
                      isFull 
                        ? 'bg-red-500 text-white' 
                        : (spotsRemaining <= 3 ? 'bg-amber-500 text-stone-900' : 'bg-emerald-600 text-white')
                    }`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      {isFull ? 'Penuh' : (spotsRemaining <= 3 ? 'Kekosongan Terhad' : 'Kekosongan Dibuka')}
                    </span>
                  </div>

                  {/* Age Group indicator */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <span className="text-xs font-bold tracking-wide uppercase bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                      Sasaran: {prog.ageGroup}
                    </span>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 sm:p-8 flex-grow space-y-6">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 group-hover:text-emerald-800 transition-colors">
                      {prog.title}
                    </h3>
                    <p className="text-stone-600 text-sm sm:text-base mt-2.5 leading-relaxed font-sans">
                      {prog.description}
                    </p>
                  </div>

                  {/* Program Metadata List */}
                  <div className="bg-stone-50/80 rounded-2xl p-4 sm:p-5 border border-stone-100 space-y-3">
                    <div className="flex items-center text-sm text-stone-700">
                      <Clock className="w-4.5 h-4.5 text-emerald-600 flex-shrink-0 mr-3" />
                      <div>
                        <span className="font-semibold block text-stone-800">Jadual Pengajian</span>
                        <span className="text-xs text-stone-500">{prog.schedule}</span>
                      </div>
                    </div>

                    <div className="flex items-center text-sm text-stone-700">
                      <DollarSign className="w-4.5 h-4.5 text-emerald-600 flex-shrink-0 mr-3" />
                      <div>
                        <span className="font-semibold block text-stone-800">Yuran Bulanan</span>
                        <span className="text-xs text-stone-500 font-serif font-bold text-emerald-700">RM {prog.fee} / sebulan</span>
                      </div>
                    </div>

                    <div className="flex items-center text-sm text-stone-700">
                      <Users className="w-4.5 h-4.5 text-emerald-600 flex-shrink-0 mr-3" />
                      <div>
                        <span className="font-semibold block text-stone-800">Kapasiti & Slot</span>
                        <span className="text-xs text-stone-500">
                          Had {totalCapacity} pelajar •{' '}
                          <span className={isFull ? 'text-red-600 font-semibold' : 'text-emerald-700 font-semibold'}>
                            {spotsRemaining} tempat masih tersedia
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="p-6 sm:p-8 pt-0 border-t border-stone-100 flex flex-col sm:flex-row gap-3">
                  <button
                    id={`btn-prog-details-${prog.id}`}
                    onClick={() => setSelectedProgramDetail(prog)}
                    className="w-full sm:w-1/2 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold py-3.5 rounded-full text-xs uppercase tracking-wider transition-colors cursor-pointer text-center"
                  >
                    Lihat Perincian
                  </button>
                  
                  <button
                    id={`btn-prog-register-${prog.id}`}
                    onClick={() => onSelectProgram(prog.id)}
                    disabled={isFull}
                    className={`w-full sm:w-1/2 font-bold py-3.5 rounded-full text-xs uppercase tracking-wider border transition-all duration-200 cursor-pointer text-center ${
                      isFull 
                        ? 'bg-stone-200 text-stone-400 border-stone-200 cursor-not-allowed' 
                        : 'bg-emerald-900 hover:bg-emerald-850 text-white border-emerald-900 shadow-sm'
                    }`}
                  >
                    Daftar Kelas Ini
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Modal Program Details (Perincian Syarat & Sukatan) */}
        {selectedProgramDetail && (
          <div id="program-detail-modal" className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl border border-stone-100 animate-in zoom-in-95 duration-200">
              <button
                id="btn-close-prog-modal"
                onClick={() => setSelectedProgramDetail(null)}
                className="absolute top-4 right-4 text-stone-400 hover:text-stone-600 p-2 rounded-xl hover:bg-stone-100"
              >
                ✕
              </button>
              
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest block mb-2">
                    Silibus Rasmi DELTA AQSA
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-stone-950">
                    {selectedProgramDetail.title}
                  </h3>
                </div>

                <div className="border-t border-b border-stone-100 py-4 space-y-3 text-stone-600 text-sm">
                  <p className="font-sans leading-relaxed">
                    Program ini direkabentuk bagi menghasilkan impak pemahaman yang mampan. Berikut adalah perincian pengajian:
                  </p>
                  <ul className="space-y-2.5 pt-2">
                    <li className="flex items-start gap-2.5">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>Buku panduan pengajian tajwid dan Iqra dibekalkan secara percuma.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>Sesi pembelajaran dipandu oleh soalan interaktif dan tasmik individu.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>Ujian kelayakan bulanan untuk kenaikan tahap pengajian.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>Keahlian percuma untuk menghadiri program bimbingan kerohanian komuniti bulanan.</span>
                    </li>
                  </ul>
                </div>
                             <div className="flex items-center justify-between text-sm bg-emerald-50/50 p-4 rounded-2xl border border-emerald-900/10">
                  <div>
                    <span className="block text-[11px] text-stone-500 uppercase tracking-wider">Yuran Bulanan</span>
                    <span className="text-lg font-serif font-bold text-emerald-900">RM {selectedProgramDetail.fee}/bulan</span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-stone-500 uppercase tracking-wider text-right">Had Sesi</span>
                    <span className="text-sm font-semibold text-stone-800 block text-right">1.5 - 2 jam per sesi</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    id="btn-modal-back"
                    onClick={() => setSelectedProgramDetail(null)}
                    className="w-1/2 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold py-3.5 rounded-full text-xs uppercase tracking-wider"
                  >
                    Tutup
                  </button>
                  <button
                    id="btn-modal-register"
                    onClick={() => {
                      const id = selectedProgramDetail.id;
                      setSelectedProgramDetail(null);
                      onSelectProgram(id);
                    }}
                    className="w-1/2 bg-emerald-900 hover:bg-emerald-850 text-white font-bold py-3.5 rounded-full text-xs uppercase tracking-wider border border-emerald-900 shadow-sm"
                  >
                    Daftar Sekarang
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
