import React from 'react';
import { PHOTOS } from '../data';

/** Hanya dipaparkan bila ada sekurang-kurangnya 2 gambar (gambar pertama sudah di bahagian atas). */
export const Gallery: React.FC = () => {
  const photos = PHOTOS.slice(1);
  if (photos.length === 0) return null;

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-brand">Suasana kelas</h2>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((p) => (
            <figure key={p.src} className="space-y-2">
              <img src={p.src} alt={p.caption} className="w-full aspect-square object-cover rounded-2xl" loading="lazy" />
              {p.caption && <figcaption className="text-sm text-stone-500">{p.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
