import React, { useState } from 'react';
import { INITIAL_TESTIMONIALS } from '../data';
import { Quote, Star } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');

  const categories = ['Semua', 'Dewasa', 'Ibu bapa', 'Penyumbang'];

  const filteredTestimonials = selectedCategory === 'Semua' 
    ? INITIAL_TESTIMONIALS 
    : INITIAL_TESTIMONIALS.filter(t => t.category === selectedCategory);

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-bold text-emerald-900 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-900/10">
            Impak & Kesaksian
          </span>
          <h2 id="testimonials-title" className="text-3xl md:text-4xl font-serif font-bold text-slate-900 leading-tight">
            Apa Kata Komuniti DELTA AQSA?
          </h2>
          <p className="text-slate-600 font-sans max-w-2xl mx-auto text-sm sm:text-base">
            Dengarkan perkongsian ikhlas daripada para pelajar, ibu bapa dan sahabat penyumbang yang telah merasai ekosistem pendidikan kami.
          </p>
        </div>

        {/* Categories filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              id={`tab-testi-${cat.replace(/\s+/g, '-').toLowerCase()}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-full border transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-emerald-900 text-white border-emerald-900 shadow-sm'
                  : 'bg-[#FAF9F5] border-stone-200/40 text-stone-600 hover:bg-stone-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Testimonials Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {filteredTestimonials.map((test) => (
            <div 
              key={test.id}
              id={`testi-card-${test.id}`}
              className="bg-[#FAF9F5] rounded-3xl p-6 sm:p-8 border border-stone-200/40 relative shadow-sm hover:shadow-md hover:border-emerald-900/10 hover:bg-white transition-all duration-350 flex flex-col justify-between"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-emerald-900/10 fill-emerald-900/5" />
              
              <div className="space-y-4">
                {/* Visual Stars */}
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  ))}
                </div>

                <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-sans italic">
                  {test.text}
                </p>
              </div>

              {/* Contributor Profile Info footer */}
              <div className="flex items-center gap-4 mt-6 pt-5 border-t border-stone-200/30">
                <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 border-2 border-emerald-900/10">
                  <img 
                     src={test.avatar} 
                     alt={test.name}
                     className="w-full h-full object-cover"
                     referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <span className="font-serif font-bold text-slate-900 block text-sm sm:text-base leading-none">
                    {test.name}
                  </span>
                  <span className="text-[10px] sm:text-[11px] text-stone-500 block mt-1">
                    {test.role}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
