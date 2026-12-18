import React from 'react';
import { Megaphone } from 'lucide-react';
import { Announcement, formatDate } from '../kariah';

/** Pengumuman bulanan dari /admin. Tidak dipaparkan jika tiada. */
export const Pengumuman: React.FC<{ items: Announcement[] }> = ({ items }) => {
  if (items.length === 0) return null;
  const [latest, ...older] = items;
  return (
    <section id="pengumuman" className="py-14 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gold">
          <Megaphone className="w-4 h-4" /> Pengumuman kariah
        </p>
        <article className="mt-4 rounded-3xl bg-gold/10 border-2 border-gold/60 p-6 sm:p-8">
          <p className="text-sm font-semibold text-white/60">{formatDate(latest.createdAt)}</p>
          <h2 className="mt-1 text-2xl sm:text-4xl font-black tracking-tight text-white">{latest.title}</h2>
          <p className="mt-4 text-lg text-white/80 whitespace-pre-line leading-relaxed">{latest.body}</p>
          <a
            href="#infak"
            className="mt-6 inline-block rounded-full bg-gold hover:bg-[#d9b453] text-brand-dark font-bold px-6 py-3 transition-colors"
          >
            Infak sekarang
          </a>
        </article>
        {older.length > 0 && (
          <div className="mt-4 grid md:grid-cols-2 gap-4">
            {older.map((a) => (
              <article key={a.id} className="rounded-3xl bg-white/[0.06] border border-white/15 p-6">
                <p className="text-sm font-semibold text-white/60">{formatDate(a.createdAt)}</p>
                <h3 className="mt-1 text-xl font-black text-white">{a.title}</h3>
                <p className="mt-2 text-white/80 whitespace-pre-line line-clamp-4">{a.body}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
