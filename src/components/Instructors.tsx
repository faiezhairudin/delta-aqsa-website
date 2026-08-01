import React from 'react';
import { INITIAL_INSTRUCTORS } from '../data';
import { GraduationCap, HeartHandshake, BookOpen } from 'lucide-react';

export const Instructors: React.FC = () => {
  return (
    <section id="instructors" className="py-20 bg-[#FAF9F5] border-b border-stone-200/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-emerald-900 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-900/10">
            Barisan Murabbi
          </span>
          <h2 id="instructors-title" className="text-3xl md:text-4xl font-serif font-bold text-slate-900 leading-tight">
            Tenaga Pengajar Profesional & Berpengalaman
          </h2>
          <p className="text-slate-600 font-sans max-w-2xl mx-auto text-sm sm:text-base">
            Mengenali barisan pendidik Al-Quran kami yang komited, mempunyai sijil kelayakan tinggi, serta mempunyai pendekatan mengajar yang sangat penyabar.
          </p>
        </div>

        {/* Instructors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {INITIAL_INSTRUCTORS.map((inst) => (
            <div 
              key={inst.id}
              id={`instructor-card-${inst.id}`}
              className="bg-white rounded-3xl border border-stone-200/40 overflow-hidden shadow-sm hover:shadow-md hover:border-emerald-900/10 transition-all duration-350 p-6 sm:p-8 flex flex-col sm:flex-row gap-6 sm:gap-8 group"
            >
              
              {/* Photo Frame */}
              <div className="w-full sm:w-44 h-48 sm:h-auto rounded-2xl overflow-hidden shrink-0 relative bg-stone-100 border border-stone-200">
                <img 
                  src={inst.image} 
                  alt={inst.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-3 left-3 right-3 text-center bg-white/20 backdrop-blur-md border border-white/10 text-white text-[10px] font-semibold py-1 rounded-md uppercase tracking-wide">
                  PENDIDIK
                </span>
              </div>

              {/* Bio Details */}
              <div className="flex-grow space-y-4">
                
                {/* Name & Role */}
                <div>
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-slate-900 leading-snug group-hover:text-emerald-900 transition-colors">
                    {inst.name}
                  </h3>
                  <span className="text-xs font-bold text-emerald-900 tracking-wide block uppercase mt-1">
                    {inst.role}
                  </span>
                </div>

                {/* Info blocks */}
                <div className="space-y-3 font-sans text-xs sm:text-sm text-stone-600">
                  
                  {/* Experience */}
                  <div className="flex gap-2.5">
                    <div className="w-5 h-5 rounded-md bg-stone-100 flex items-center justify-center text-stone-600 shrink-0 mt-0.5">
                      <GraduationCap className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="font-semibold block text-stone-700">Kelayakan & Pengalaman</span>
                      <p className="text-[11.5px] text-stone-500 leading-relaxed mt-0.5">{inst.experience}</p>
                    </div>
                  </div>

                  {/* Approach */}
                  <div className="flex gap-2.5">
                    <div className="w-5 h-5 rounded-md bg-emerald-50 flex items-center justify-center text-emerald-900 shrink-0 mt-0.5">
                      <HeartHandshake className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="font-semibold block text-stone-700">Pendekatan Mengajar</span>
                      <p className="text-[11.5px] text-stone-500 leading-relaxed mt-0.5">{inst.approach}</p>
                    </div>
                  </div>

                  {/* Program Managed */}
                  <div className="flex gap-2.5">
                    <div className="w-5 h-5 rounded-md bg-amber-50 flex items-center justify-center text-amber-650 shrink-0 mt-0.5">
                      <BookOpen className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="font-semibold block text-stone-700">Program Utama Dikendali</span>
                      <p className="text-[11.5px] text-emerald-900 font-semibold mt-0.5">{inst.programManaged}</p>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
