import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { BookOpen, Loader2, Play, Square } from 'lucide-react';
import { BACAAN, TAHAJUD_ISI, amalanFor } from '../amalan';
import type { TahajudIsi, WaktuAmalan } from '../amalan';
import { KREDIT_AZAN, audioTahajud, hentiAzan, jenisAzan, mainAzan, pantauAzan, statusAzan } from '../azan';
import type { JenisAudio } from '../azan';
import { PRAYERS } from '../solat';

const label = (w: WaktuAmalan) => (w === 'tahajud' ? 'Tahajud' : PRAYERS.find((p) => p.key === w)!.label);

/** Butang main / henti azan atau selawat. */
export const ButangAzan: React.FC<{ jenis: JenisAudio; onBlocked?: () => void }> = ({ jenis, onBlocked }) => {
  const nama = jenis === 'selawat' ? 'selawat' : 'azan';
  const status = useSyncExternalStore(pantauAzan, () => statusAzan(jenis), () => 'senyap' as const);
  const aktif = status !== 'senyap';
  const Icon = status === 'memuat' ? Loader2 : aktif ? Square : Play;
  return (
    <button
      type="button"
      onClick={() => (aktif ? hentiAzan() : void mainAzan(jenis).then((ok) => !ok && onBlocked?.()))}
      className="inline-flex items-center gap-2 rounded-full bg-gold hover:bg-[#d9b453] text-brand-dark font-bold px-4 py-2 text-sm transition-colors"
    >
      <Icon className={`w-4 h-4 ${status === 'memuat' ? 'animate-spin' : 'fill-current'}`} aria-hidden />
      {aktif ? `Hentikan ${nama}` : `Dengar ${nama}`}
    </button>
  );
};

/**
 * Kad amalan waktu semasa: ayat Al-Quran atau hadis sahih yang sama seperti dalam notifikasi, dengan butang azan.
 * Bila dibuka dari notifikasi (?main=subuh atau ?main=tahajud&isi=selawat) audio cuba dimainkan terus.
 */
export const AmalanWaktu: React.FC<{ waktu: WaktuAmalan | null; dateKey: string }> = ({ waktu, dateKey }) => {
  const [tahajud, setTahajud] = useState<TahajudIsi | null>(null);
  const [perluTekan, setPerluTekan] = useState(false);
  const kad = useRef<HTMLDivElement>(null);
  const sudahBaca = useRef(false);

  useEffect(() => {
    if (sudahBaca.current) return;
    const q = new URLSearchParams(window.location.search);
    const main = q.get('main');
    if (!main) return;
    if (main !== 'tahajud' && !waktu) return; // Tunggu waktu solat dimuatkan.
    sudahBaca.current = true;
    // Buang ?main supaya azan tidak berulang bila halaman dimuat semula.
    window.history.replaceState(null, '', window.location.pathname);
    kad.current?.scrollIntoView({ block: 'center' });
    if (main === 'tahajud') {
      const isi = TAHAJUD_ISI.find((i) => i === q.get('isi')) ?? 'zikir';
      setTahajud(isi);
      const audio = audioTahajud(isi);
      if (audio) void mainAzan(audio).then((ok) => setPerluTekan(!ok));
    } else if (main === waktu) {
      void mainAzan(jenisAzan(waktu)).then((ok) => setPerluTekan(!ok));
    }
  }, [waktu]);

  // Bila waktu solat baru masuk semasa halaman terbuka, kad bertukar daripada tahajud kepada waktu itu.
  const waktuAsal = useRef(waktu);
  useEffect(() => {
    if (waktuAsal.current && waktu !== waktuAsal.current) setTahajud(null);
    waktuAsal.current = waktu;
  }, [waktu]);

  const papar = tahajud ? 'tahajud' : waktu;
  if (!papar) return <div ref={kad} />;
  const amalan = amalanFor(papar, dateKey);
  const bacaan = tahajud && tahajud !== 'azan' ? BACAAN[tahajud] : null;
  const jenis = (tahajud ? audioTahajud(tahajud) : null) ?? jenisAzan(papar);
  const kredit = KREDIT_AZAN[jenis];

  return (
    <div ref={kad} className="mt-4 rounded-2xl border border-gold/40 bg-gold/10 p-4 sm:p-5">
      <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gold">
        <BookOpen className="w-4 h-4" aria-hidden /> Amalan waktu {label(papar)}
      </p>
      {bacaan && (
        <div className="mt-3 rounded-xl bg-white/[0.06] px-4 py-3 text-center">
          <p lang="ar" dir="rtl" className="font-arab text-2xl leading-[2.2] text-white">
            {bacaan.arab}
          </p>
          <p className="mt-1 font-bold text-white">{bacaan.rumi}</p>
        </div>
      )}
      {amalan.arab && (
        <p lang="ar" dir="rtl" className="mt-3 font-arab text-2xl leading-[2.2] text-white">
          {amalan.arab}
        </p>
      )}
      <p className="mt-2 text-white/90">{amalan.teks}</p>
      <p className="mt-1 text-sm font-semibold text-gold">{amalan.sumber}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
        <ButangAzan jenis={jenis} onBlocked={() => setPerluTekan(true)} />
        {perluTekan && <p className="text-xs text-white/70">Telefon menyekat bunyi automatik. Tekan butang untuk dengar.</p>}
        {kredit && (
          <a href={kredit.url} target="_blank" rel="noreferrer" className="text-[11px] text-white/50 hover:text-white underline">
            {kredit.teks}
          </a>
        )}
      </div>
    </div>
  );
};
