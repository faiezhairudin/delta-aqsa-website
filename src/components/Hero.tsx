import React from 'react';
import { INFAK_MONTHLY_TARGET, INFAK_NEEDS, PHOTOS, formatRM } from '../data';

export const Hero: React.FC = () => {
  const photo = PHOTOS[0];

  return (
    <section className="bg-brand text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block rounded-full bg-gold/15 text-gold text-xs font-bold uppercase tracking-widest px-4 py-1.5">
            Infak Ramadan · Setiap Bulan
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight">
            Bantu kelas Al‑Quran ini terus berjalan.
          </h1>
          <p className="mt-6 text-lg text-white/80 max-w-xl leading-relaxed">
            DELTA AQ SAR perlukan <strong className="text-white">{formatRM(INFAK_MONTHLY_TARGET)} sebulan</strong> untuk
            gaji guru dan bil Surau Ar-Rawdhah. Jadilah penyumbang bulanan, walaupun RM10.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a
              href="#infak"
              className="rounded-full bg-gold hover:bg-[#b58d2c] text-brand-dark font-extrabold text-base px-8 py-4 text-center transition-colors"
            >
              Saya Nak Infak Bulanan
            </a>
            <a
              href="#jadual"
              className="rounded-full border-2 border-white/30 hover:border-white text-white font-bold text-base px-8 py-4 text-center transition-colors"
            >
              Daftar Kelas
            </a>
          </div>
        </div>

        <div className="space-y-4">
          {photo && (
            <img
              src={photo.src}
              alt={photo.caption}
              className="w-full aspect-[4/3] object-cover rounded-3xl"
            />
          )}
          <div className="bg-white text-stone-900 rounded-3xl p-6 sm:p-8 shadow-2xl">
            <p className="text-sm font-bold uppercase tracking-widest text-stone-500">Keperluan setiap bulan</p>
            <p className="mt-2 text-5xl sm:text-6xl font-black text-brand tracking-tight">
              {formatRM(INFAK_MONTHLY_TARGET)}
            </p>

            <div className="mt-6 flex h-3 rounded-full overflow-hidden">
              {INFAK_NEEDS.map((n, i) => (
                <div
                  key={n.label}
                  className={i === 0 ? 'bg-brand' : 'bg-gold'}
                  style={{ width: `${(n.amount / INFAK_MONTHLY_TARGET) * 100}%` }}
                />
              ))}
            </div>

            <ul className="mt-6 space-y-4">
              {INFAK_NEEDS.map((n, i) => (
                <li key={n.label} className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <span className={`mt-1.5 w-3 h-3 rounded-full shrink-0 ${i === 0 ? 'bg-brand' : 'bg-gold'}`} />
                    <div>
                      <p className="font-bold">{n.label}</p>
                      <p className="text-sm text-stone-500">{n.note}</p>
                    </div>
                  </div>
                  <p className="font-black text-lg whitespace-nowrap">{formatRM(n.amount)}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
