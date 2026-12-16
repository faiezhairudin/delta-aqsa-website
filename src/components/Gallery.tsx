import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Photo } from '../galeri';

/** Galeri "Suasana kelas": grid gambar, klik untuk lihat besar. Tersembunyi bila tiada gambar. */
export const Gallery: React.FC<{ photos: Photo[] }> = ({ photos }) => {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, close, step]);

  if (photos.length === 0) return null;
  const current = open === null ? null : photos[open];

  return (
    <section id="galeri" className="py-20 md:py-28 bg-cream scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <p className="text-sm font-bold uppercase tracking-widest text-gold">Galeri</p>
        <h2 className="mt-2 text-3xl sm:text-5xl font-black tracking-tight text-brand">Suasana kelas</h2>
        <p className="mt-4 text-lg text-stone-600 max-w-2xl">
          Pelajar kecil dan dewasa belajar Al‑Quran bersama guru setiap minggu. Infak anda yang memastikan kelas ini terus
          berjalan.
        </p>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {photos.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setOpen(i)}
              className={`group relative overflow-hidden rounded-2xl bg-stone-200 text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-gold ${
                i === 0 && photos.length % 3 === 0 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <img
                src={p.thumb}
                alt={p.caption || 'Suasana kelas di DELTA AQ SAR'}
                className="w-full h-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              {p.caption && (
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-8 text-sm font-semibold text-white">
                  {p.caption}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption || 'Gambar'}
          className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center p-4"
          onClick={close}
        >
          <button onClick={close} aria-label="Tutup" className="absolute top-4 right-4 rounded-full bg-white/10 hover:bg-white/20 p-2 text-white">
            <X className="w-6 h-6" />
          </button>
          {photos.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label="Gambar sebelum"
                className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 rounded-full bg-white/10 hover:bg-white/20 p-2 text-white"
              >
                <ChevronLeft className="w-7 h-7" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label="Gambar seterusnya"
                className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 rounded-full bg-white/10 hover:bg-white/20 p-2 text-white"
              >
                <ChevronRight className="w-7 h-7" />
              </button>
            </>
          )}
          <img
            src={current.src}
            alt={current.caption || 'Suasana kelas di DELTA AQ SAR'}
            className="max-h-[80vh] max-w-full rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="mt-4 text-center text-white/90 max-w-2xl">
            {current.caption}
            <span className="ml-2 text-white/50 text-sm">
              {open! + 1} / {photos.length}
            </span>
          </p>
        </div>
      )}
    </section>
  );
};
