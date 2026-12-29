import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpenText, Lightbulb } from 'lucide-react';
import { LANGKAH_SOLAT } from '../bacaanSolat';
import { GambarSolat } from './GambarSolat';

/**
 * Maksud bacaan dalam solat: pilih gerakan (gambar orang), baca maksudnya baris demi baris.
 * Di telefon, gambar boleh dileret ke kiri atau kanan.
 */
export const MaksudSolat: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [i, setI] = useState(0);
  const kad = useRef<HTMLDivElement>(null);
  const jalur = useRef<HTMLOListElement>(null);
  const sentuh = useRef<{ x: number; y: number } | null>(null);
  const langkah = LANGKAH_SOLAT[i];
  const akhir = LANGKAH_SOLAT.length - 1;
  const ke = (n: number) => setI(Math.min(akhir, Math.max(0, n)));

  // Pastikan gerakan yang dipilih kelihatan dalam jalur gambar (tanpa menggerakkan halaman).
  useEffect(() => {
    const ol = jalur.current;
    const li = ol?.children[i] as HTMLElement | undefined;
    if (ol && li) ol.scrollTo({ left: li.offsetLeft - (ol.clientWidth - li.clientWidth) / 2, behavior: 'smooth' });
  }, [i]);

  const seterusnya = () => {
    ke(i === akhir ? 0 : i + 1);
    kad.current?.scrollIntoView({ block: 'start' });
  };

  const butangArah = 'grid place-items-center w-11 h-11 rounded-full bg-brand-dark/80 border border-white/25 text-white hover:border-gold hover:text-gold disabled:opacity-30 disabled:pointer-events-none transition-colors';

  return (
    <div id="maksud-solat" ref={kad} className={`min-w-0 rounded-3xl border border-white/15 bg-white/[0.05] p-5 sm:p-7 ${className}`}>
      <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gold">
        <BookOpenText className="w-4 h-4" aria-hidden /> Maksud dalam solat
      </p>
      <h2 className="mt-1 text-2xl sm:text-4xl font-black text-white">Apa yang kita sebut dalam solat?</h2>
      <p className="mt-1 text-white/70">Tekan gambar untuk baca maksudnya.</p>

      <ol ref={jalur} className="relative mt-5 -mx-5 sm:-mx-7 px-5 sm:px-7 py-1 flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {LANGKAH_SOLAT.map((l, n) => (
          <li key={l.id} className="shrink-0 w-[5.5rem] lg:w-auto lg:flex-1">
            <button
              type="button"
              onClick={() => ke(n)}
              aria-current={n === i ? 'step' : undefined}
              className={`w-full h-full rounded-2xl border px-1.5 pt-2 pb-2.5 flex flex-col items-center gap-1.5 transition-colors ${
                n === i ? 'border-gold bg-gold/20 text-gold' : 'border-white/10 bg-white/[0.03] text-white/75 hover:border-white/40'
              }`}
            >
              <GambarSolat pose={l.pose} className="h-14 w-full" />
              <span className="text-xs font-bold leading-tight text-center">{l.nama}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-5 grid lg:grid-cols-5 gap-5 lg:gap-8 lg:items-start">
        <div
          className="lg:col-span-2 lg:sticky lg:top-24 relative rounded-3xl bg-brand border border-gold/30 overflow-hidden touch-pan-y"
          onTouchStart={(e) => {
            sentuh.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
          }}
          onTouchEnd={(e) => {
            const mula = sentuh.current;
            sentuh.current = null;
            if (!mula) return;
            const dx = e.changedTouches[0].clientX - mula.x;
            const dy = e.changedTouches[0].clientY - mula.y;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) ke(i + (dx < 0 ? 1 : -1));
          }}
        >
          <GambarSolat pose={langkah.pose} latar label={`Gambar orang bersolat: ${langkah.nama}`} className="w-full h-64 sm:h-80 lg:h-[24rem]" />
          <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none [&>button]:pointer-events-auto">
            <button type="button" onClick={() => ke(i - 1)} disabled={i === 0} aria-label="Gerakan sebelumnya" className={butangArah}>
              <ArrowLeft className="w-5 h-5" aria-hidden />
            </button>
            <button type="button" onClick={() => ke(i + 1)} disabled={i === akhir} aria-label="Gerakan seterusnya" className={butangArah}>
              <ArrowRight className="w-5 h-5" aria-hidden />
            </button>
          </div>
        </div>

        <div className="lg:col-span-3 min-w-0">
          <div aria-live="polite">
            <p className="text-sm font-bold text-white/60">
              {i + 1} daripada {LANGKAH_SOLAT.length}
              {langkah.ulang ? ` · ${langkah.ulang}` : ''}
            </p>
            <h3 className="text-3xl sm:text-4xl font-black text-gold leading-tight">{langkah.nama}</h3>
            <p className="mt-1 text-lg sm:text-xl font-bold text-white">{langkah.inti}</p>
          </div>

          <ul className="mt-3 divide-y divide-white/10">
            {langkah.bacaan.map((b) => (
              <li key={b.arab} className={langkah.ringkas ? 'py-1.5 grid grid-cols-[1fr_auto] items-center gap-x-4' : 'py-4'}>
                <p
                  lang="ar"
                  dir="rtl"
                  className={`font-arab text-2xl sm:text-[1.7rem] leading-[2.1] text-white ${langkah.ringkas ? 'col-start-2 row-start-1 row-span-2' : ''}`}
                >
                  {b.arab}
                </p>
                <p className={`text-sm italic text-white/60 ${langkah.ringkas ? 'self-end' : 'mt-1'}`}>{b.rumi}</p>
                <p className={`text-lg font-semibold text-white ${langkah.ringkas ? 'self-start leading-tight' : 'mt-1'}`}>{b.maksud}</p>
                {b.jawapan && (
                  <p className="mt-2 border-l-2 border-gold pl-3 text-gold">
                    <span className="text-sm text-white/60">Allah menjawab: </span>“{b.jawapan}”
                  </p>
                )}
              </li>
            ))}
          </ul>

          {langkah.tahukah && (
            <div className="mt-2 rounded-2xl border border-gold/40 bg-gold/10 p-4">
              <p className="inline-flex items-center gap-2 font-bold text-gold">
                <Lightbulb className="w-4 h-4" aria-hidden /> Tahukah anda?
              </p>
              <p className="mt-1 text-white/90">{langkah.tahukah.teks}</p>
              <p className="mt-1 text-sm font-semibold text-gold">{langkah.tahukah.sumber}</p>
            </div>
          )}

          <p className="mt-3 text-xs text-white/50">Sumber bacaan: {langkah.sumber}.</p>

          <button
            type="button"
            onClick={seterusnya}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold hover:bg-[#d9b453] text-brand-dark font-bold px-5 py-2.5 transition-colors"
          >
            {i === akhir ? 'Ulang dari Takbir' : `Seterusnya: ${LANGKAH_SOLAT[i + 1].nama}`} <ArrowRight className="w-4 h-4" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
};
