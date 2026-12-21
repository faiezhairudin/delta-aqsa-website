import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, MessageCircle, Share2, Sparkles } from 'lucide-react';
import { whatsappLink } from '../data';
import { OpenClass, daftarText, lines } from '../kelasDibuka';

const shareText = (c: OpenClass, origin: string) =>
  `*Kelas ${c.title} masih dibuka!*\n\nSlot yang masih kosong:\n${lines(c.slots)
    .map((s) => `• ${s}`)
    .join('\n')}${c.note ? `\n\n${c.note}` : ''}\n\nDaftar: ${origin}/#kelas-dibuka`;

/** Pengumuman kelas yang masih ada kekosongan. Tidak dipaparkan jika tiada. */
export const KelasDibuka: React.FC<{ items: OpenClass[] }> = ({ items }) => {
  const [origin, setOrigin] = useState('');
  useEffect(() => setOrigin(window.location.origin), []);

  if (items.length === 0) return null;
  return (
    <section id="kelas-dibuka" className="py-14 md:py-20 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gold">
          <Sparkles className="w-4 h-4" /> Kemasukan segera
        </p>
        <h2 className="mt-2 text-3xl sm:text-5xl font-black tracking-tight text-white">Kelas masih dibuka</h2>
        <p className="mt-3 text-lg text-white/70 max-w-2xl">
          Kelas-kelas ini masih ada tempat kosong. Pilih slot yang sesuai dan tekan <b className="text-white">Daftar</b> untuk
          WhatsApp admin terus.
        </p>

        <div className={`mt-8 grid gap-5 ${items.length > 1 ? 'lg:grid-cols-2' : ''}`}>
          {items.map((c) => {
            const details = lines(c.details);
            return (
              <article key={c.id} className="flex flex-col rounded-3xl bg-white/[0.06] border-2 border-gold/50 p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">{c.title}</h3>
                  {c.note && (
                    <span className="rounded-full bg-gold text-brand-dark text-sm font-black px-3 py-1">{c.note}</span>
                  )}
                </div>

                {details.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {details.map((d) => (
                      <li key={d} className="flex gap-2.5 text-white/80">
                        <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-gold" aria-hidden /> {d}
                      </li>
                    ))}
                  </ul>
                )}

                <p className="mt-6 text-sm font-bold uppercase tracking-wider text-white/60">Slot yang masih kosong</p>
                <ul className="mt-2 space-y-2">
                  {lines(c.slots).map((s) => (
                    <li
                      key={s}
                      className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-2xl bg-brand-dark/60 border border-white/10 px-4 py-3"
                    >
                      <span className="flex flex-1 min-w-0 gap-3 font-semibold text-white">
                        <Clock className="w-5 h-5 mt-0.5 shrink-0 text-gold" aria-hidden /> {s}
                      </span>
                      <a
                        href={whatsappLink(daftarText(c.title, s))}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Daftar ${c.title}, ${s}`}
                        className="sm:ml-auto inline-flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] hover:bg-[#1fb757] text-white text-sm font-bold px-4 py-2 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden /> Daftar
                      </a>
                    </li>
                  ))}
                </ul>

                <a
                  href={`https://wa.me/?text=${encodeURIComponent(shareText(c, origin))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 self-start inline-flex items-center gap-2 text-sm font-bold text-gold hover:text-white"
                >
                  <Share2 className="w-4 h-4" aria-hidden /> Kongsi kelas ini di WhatsApp
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
