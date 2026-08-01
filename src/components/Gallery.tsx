import React, { useState } from 'react';
import { INITIAL_GALLERY } from '../data';
import { ZoomIn } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('Semua');
  const [lightboxImg, setLightboxImg] = useState<{ src: string; title: string } | null>(null);

  const categories = ['Semua', 'Aktiviti Kelas', 'Guru Mengajar', 'Buku & Bahan', 'Ruang Belajar', 'Program Komuniti', 'Majlis Khas'];

  const filteredGallery = activeCategory === 'Semua'
    ? INITIAL_GALLERY
    : INITIAL_GALLERY.filter(g => g.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-[#FAF9F5] border-t border-b border-stone-200/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-bold text-emerald-900 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-900/10">
            Lensa Delta Aqsa
          </span>
          <h2 id="gallery-title" className="text-3xl md:text-4xl font-serif font-bold text-slate-900 leading-tight">
            Galeri Aktiviti & Prasarana Kami
          </h2>
          <p className="text-slate-600 font-sans max-w-2xl mx-auto text-sm sm:text-base">
            Sorotan lensa sekitar sesi pengajian harian, ruang fizikal, projek kebajikan komuniti serta majlis khatam Al-Quran para pelajar kami.
          </p>
        </div>

        {/* Categories Tab selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 max-w-5xl mx-auto">
          {categories.map(cat => (
            <button
              key={cat}
              id={`tab-gallery-${cat.replace(/\s+/g, '-').toLowerCase()}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-full border transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-emerald-900 text-white border-emerald-900 shadow-sm'
                  : 'bg-white border-stone-200/40 text-stone-600 hover:bg-[#FAF9F5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div 
              key={item.id}
              id={`gallery-item-${item.id}`}
              onClick={() => setLightboxImg({ src: item.image, title: item.title })}
              className="group relative bg-white border border-stone-200/40 p-3 rounded-2xl shadow-sm hover:shadow-md hover:border-emerald-900/10 transition-all duration-350 cursor-zoom-in"
            >
              {/* Photo */}
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-stone-950">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-stone-950/20 group-hover:bg-stone-950/40 transition-colors" />
                
                {/* Zoom indicator hover icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-white/95 backdrop-blur-sm p-3 rounded-full text-emerald-900 shadow-md">
                    <ZoomIn className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Title & category */}
              <div className="mt-3.5 px-1.5 pb-1">
                <span className="text-[10px] font-bold text-emerald-900 uppercase tracking-wider block">
                  {item.category}
                </span>
                <span className="text-sm font-serif font-bold text-slate-800 mt-1 block group-hover:text-emerald-900 transition-colors line-clamp-1">
                  {item.title}
                </span>
              </div>

            </div>
          ))}
        </div>

        {/* Lightbox Modal overlay */}
        {lightboxImg && (
          <div 
            id="lightbox-overlay"
            onClick={() => setLightboxImg(null)}
            className="fixed inset-0 bg-stone-900/90 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-4 cursor-zoom-out animate-in fade-in duration-200"
          >
            <div className="max-w-4xl w-full relative space-y-3">
              <button 
                onClick={() => setLightboxImg(null)}
                className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white rounded-full p-2 text-sm z-50"
              >
                ✕ Close
              </button>
              
              <img 
                src={lightboxImg.src} 
                alt={lightboxImg.title}
                className="w-full h-auto max-h-[80vh] object-contain rounded-2xl shadow-2xl border border-white/10"
                referrerPolicy="no-referrer"
              />
              
              <p className="text-center text-white text-sm sm:text-base font-serif font-semibold">
                {lightboxImg.title}
              </p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
