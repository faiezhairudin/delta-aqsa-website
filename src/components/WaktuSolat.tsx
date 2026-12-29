import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AmalanWaktu } from './AmalanWaktu';
import { MaksudSolat } from './MaksudSolat';
import { PeringatanSolat } from './PeringatanSolat';
import { notisSolat, notisTahajud } from '../amalan';
import { jenisAudio } from '../azan';
import { alertNow, getTahajud, isOn as peringatanOn } from '../peringatan';
import { ArrowRight, CalendarHeart, Clock, Compass, Moon } from 'lucide-react';
import {
  PRAYERS,
  SOLAT_ZONE,
  SOLAT_ZONE_LABEL,
  addDays,
  atMyTime,
  computeSolatDay,
  formatHijri,
  formatMasihi,
  formatSolatTime,
  hijriOffset,
  myDateKey,
  parseHijri,
  toHijri,
  upcomingEvents,
} from '../solat';
import type { PrayerKey, SolatDay, SolatResponse } from '../solat';

/** "1 jam 12 minit" / "8 minit" */
const formatLeft = (ms: number) => {
  const totalMin = Math.max(0, Math.ceil(ms / 60000));
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  if (h === 0) return `${m} minit`;
  return m === 0 ? `${h} jam` : `${h} jam ${m} minit`;
};

/** Waktu solat seterusnya (selepas Isyak = Subuh esok). Syuruk bukan waktu solat, jadi dilangkau. */
function nextPrayer(days: SolatDay[], now: Date) {
  for (const day of days) {
    for (const p of PRAYERS) {
      if (p.key === 'syuruk') continue;
      const at = atMyTime(day.date, day[p.key]);
      if (at > now) return { key: p.key, label: p.label, date: day.date, at };
    }
  }
  return null;
}

/** Waktu yang sedang masuk sekarang (untuk tanda pada jadual hari ini). */
function currentPrayer(day: SolatDay, now: Date): PrayerKey | null {
  let current: PrayerKey | null = null;
  for (const p of PRAYERS) if (atMyTime(day.date, day[p.key]) <= now) current = p.key;
  return current;
}

/**
 * Waktu solat hari ini (zon JAKIM SGR03, Klang) dengan kiraan ke waktu seterusnya,
 * dan kiraan hari ke Ramadan serta tarikh-tarikh penting. Dikira di pelayar supaya sentiasa terkini.
 */
const SAVED_KEY = 'waktu-solat';

function readSaved(todayKey: string): SolatResponse | null {
  try {
    const d = JSON.parse(localStorage.getItem(SAVED_KEY) ?? 'null') as SolatResponse | null;
    return d && d.zone === SOLAT_ZONE && Array.isArray(d.days) && d.days[0]?.date === todayKey ? d : null;
  } catch {
    return null;
  }
}

function saveForToday(d: SolatResponse) {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(d));
  } catch {
    // Storan penuh atau disekat: abaikan.
  }
}

/** asPage: dipaparkan sebagai halaman /waktu-solat sendiri (dengan tajuk besar). */
export const WaktuSolat: React.FC<{ asPage?: boolean }> = ({ asPage = false }) => {
  const [now, setNow] = useState<Date | null>(null);
  const [data, setData] = useState<SolatResponse | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 20_000);
    return () => clearInterval(timer);
  }, []);

  const todayKey = now ? myDateKey(now) : null;

  // Ambil waktu solat semula bila tarikh Malaysia bertukar (laman dibiar terbuka melepasi tengah malam).
  useEffect(() => {
    if (!todayKey) return;
    let cancelled = false;
    // Waktu solat yang sudah diambil hari ini disimpan dalam pelayar, jadi lawatan seterusnya terus papar tanpa menunggu.
    const saved = readSaved(todayKey);
    if (saved) {
      setData(saved);
      return;
    }
    // Gunakan URL berasingan supaya pelayar tidak guna respons cache daripada zon lama.
    fetch(`/api/waktu-solat?zone=${SOLAT_ZONE}`)
      .then((r) => (r.ok ? (r.json() as Promise<SolatResponse>) : Promise.reject(r.status)))
      .then((d) => {
        if (cancelled) return;
        if (d.zone !== SOLAT_ZONE || !Array.isArray(d.days) || !d.days.some((day) => day.date === todayKey)) {
          throw new Error('zon atau tarikh tidak sepadan');
        }
        setData(d);
        if (d.source !== 'anggaran') saveForToday(d);
      })
      .catch(() => {
        if (cancelled) return;
        setData({ zone: SOLAT_ZONE, source: 'anggaran', days: [0, 1, 2].map((i) => computeSolatDay(addDays(todayKey, i))) });
      });
    return () => {
      cancelled = true;
    };
  }, [todayKey]);

  const today = data && todayKey ? data.days.find((d) => d.date === todayKey) ?? null : null;
  const next = data && now ? nextPrayer(data.days, now) : null;
  const current = today && now ? currentPrayer(today, now) : null;
  // Selepas tengah malam sebelum Subuh masih waktu Isyak; selepas Syuruk kekal amalan Subuh.
  const waktuAmalan = !today ? null : current === null ? 'isyak' : current === 'syuruk' ? 'subuh' : current;
  const jakimHijri = today?.date === todayKey ? parseHijri(today?.hijri) : null;
  const hijri = jakimHijri ?? (todayKey ? toHijri(todayKey) : null);
  // Tarikh penting ikut takwim JAKIM bila ada, jika tidak ikut kalendar Umm al-Qura pelayar.
  const offset = todayKey ? hijriOffset(todayKey, jakimHijri) : 0;
  const events = useMemo(() => (todayKey ? upcomingEvents(todayKey, offset) : []), [todayKey, offset]);

  // Bila laman dibuka dan peringatan dihidupkan: azan + notifikasi tepat bila waktu masuk.
  const prevNow = useRef<Date | null>(null);
  useEffect(() => {
    const prev = prevNow.current;
    prevNow.current = now;
    if (!prev || !now || !data || !peringatanOn()) return;
    // Jangan laungkan azan lewat bila telefon baru dibuka semula selepas lama tidur.
    const baruMasuk = (at: Date) => at > prev && at <= now && now.getTime() - at.getTime() <= 10 * 60 * 1000;
    for (const day of data.days) {
      for (const p of PRAYERS) {
        if (p.key === 'syuruk') continue;
        const at = atMyTime(day.date, day[p.key]);
        if (baruMasuk(at)) void alertNow(notisSolat(p.key, p.label, formatSolatTime(day[p.key]), day.date), jenisAudio(p.key));
      }
    }
    const tahajud = getTahajud();
    const hariIni = myDateKey(now);
    if (tahajud.masa && baruMasuk(atMyTime(hariIni, tahajud.masa))) {
      void alertNow(notisTahajud(formatSolatTime(tahajud.masa), hariIni), jenisAudio('tahajud'));
    }
  }, [now, data]);

  const ramadan = events.find((e) => e.ramadan);
  const hijriToday = hijri;
  const inRamadan = hijriToday?.month === 9;
  const raya = events.find((e) => e.name === 'Hari Raya Aidilfitri');
  const others = events.filter((e) => e !== ramadan && !(inRamadan && e === raya)).slice(0, 4);

  return (
    <section id="waktu-solat" className={`py-12 md:py-16 scroll-mt-20 ${asPage ? '' : 'border-b border-white/10'}`}>
      {asPage && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-6">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">Waktu Solat</h1>
          <p className="mt-2 text-white/70">Zon Klang & Kuala Langat (JAKIM SGR03), serta kiraan hari ke Ramadan dan tarikh penting.</p>
        </div>
      )}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-5 gap-5 lg:items-start">
        {/* Waktu solat */}
        <div className="lg:col-span-3 rounded-3xl border border-white/15 bg-white/[0.05] p-5 sm:p-7">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gold">
                <Clock className="w-4 h-4" aria-hidden /> Waktu solat hari ini
              </p>
              <p className="mt-1 text-white/70 text-sm">
                {today ? formatMasihi(today.date) : '\u00a0'}
                {hijri ? ` · ${formatHijri(hijri)}` : ''}
              </p>
            </div>
            <p className="text-xs text-white/50">{SOLAT_ZONE_LABEL}</p>
          </div>

          <div className="mt-5 rounded-2xl bg-gold text-brand-dark px-5 py-4 min-h-[5.5rem] flex flex-col justify-center" aria-live="polite">
            {next && now ? (
              <>
                <p className="text-sm font-bold uppercase tracking-wider">
                  Seterusnya{next.date !== todayKey ? ' (esok)' : ''}
                </p>
                <p className="text-2xl sm:text-3xl font-black leading-tight">
                  {next.label} {formatSolatTime(data!.days.find((d) => d.date === next.date)![next.key])}
                  <span className="block sm:inline sm:ml-2 text-lg sm:text-xl font-bold opacity-80">
                    dalam {formatLeft(next.at.getTime() - now.getTime())}
                  </span>
                </p>
              </>
            ) : (
              <p className="font-bold">Memuatkan waktu solat…</p>
            )}
          </div>

          <ul className="mt-4 grid grid-cols-3 sm:grid-cols-6 gap-2">
            {PRAYERS.map((p) => {
              const isNext = next?.key === p.key && next.date === today?.date;
              const isNow = current === p.key && p.key !== 'syuruk';
              return (
                <li
                  key={p.key}
                  className={`rounded-2xl px-2 py-3 text-center border ${
                    isNext ? 'border-gold bg-gold/15' : isNow ? 'border-white/40 bg-white/10' : 'border-white/10 bg-white/[0.03]'
                  } ${p.key === 'syuruk' ? 'opacity-70' : ''}`}
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/60">{p.label}</p>
                  <p className={`mt-1 whitespace-nowrap text-base sm:text-[15px] lg:text-base font-extrabold ${isNext ? 'text-gold' : 'text-white'}`}>
                    {today ? formatSolatTime(today[p.key]) : '--:--'}
                  </p>
                  {isNow && <p className="text-[10px] font-bold uppercase text-gold">Sekarang</p>}
                </li>
              );
            })}
          </ul>

          {todayKey && <AmalanWaktu waktu={waktuAmalan} dateKey={todayKey} />}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-white/45">
              {data?.source === 'anggaran'
                ? 'Anggaran kiraan (kaedah JAKIM) kerana sumber JAKIM tidak dapat dicapai. Beza mungkin 1-5 minit.'
                : 'Sumber: JAKIM e-Solat.'}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <PeringatanSolat />
              <a
                href="/kiblat"
                className="inline-flex items-center gap-2 rounded-full border-2 border-gold/70 hover:bg-gold hover:text-brand-dark text-gold font-bold px-4 py-2 text-sm transition-colors"
              >
                <Compass className="w-4 h-4" aria-hidden /> Arah kiblat
              </a>
            </div>
          </div>
        </div>

        {/* Telefon: terus di bawah waktu solat. Desktop: lebar penuh di bawah kedua-dua kad. */}
        <MaksudSolat className="lg:order-3 lg:col-span-5" />

        {/* Kiraan hari */}
        <div className="lg:order-2 lg:col-span-2 flex flex-col gap-4">
          {inRamadan && hijriToday ? (
            <div className="rounded-3xl border-2 border-gold/70 bg-gold/10 p-5 sm:p-7">
              <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gold">
                <Moon className="w-4 h-4" aria-hidden /> Ramadan Al-Mubarak
              </p>
              <p className="mt-2 text-5xl sm:text-6xl font-black text-white leading-none">
                Hari ke-{hijriToday.day}
              </p>
              {raya && (
                <p className="mt-2 text-white/75">
                  {raya.daysLeft} hari lagi ke {raya.name} (anggaran)
                </p>
              )}
              <a
                href="/infak"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold hover:bg-[#d9b453] text-brand-dark font-bold px-5 py-2.5 transition-colors"
              >
                Infak Ramadan <ArrowRight className="w-4 h-4" aria-hidden />
              </a>
            </div>
          ) : ramadan ? (
            <div className="rounded-3xl border-2 border-gold/70 bg-gold/10 p-5 sm:p-7">
              <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gold">
                <Moon className="w-4 h-4" aria-hidden /> Menuju Ramadan {ramadan.hijri.split(' ').pop()}
              </p>
              <p className="mt-2 flex items-baseline gap-3 text-white">
                <span className="text-6xl sm:text-7xl font-black leading-none">{ramadan.daysLeft}</span>
                <span className="text-xl font-bold">hari lagi</span>
              </p>
              <p className="mt-2 text-sm text-white/70">
                Jangkaan 1 Ramadan: {formatMasihi(ramadan.date)}
                {ramadan.official ? '' : ' (tertakluk pengisytiharan rasmi)'}
              </p>
              <a
                href="/infak"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold hover:bg-[#d9b453] text-brand-dark font-bold px-5 py-2.5 transition-colors"
              >
                Sedia infak Ramadan <ArrowRight className="w-4 h-4" aria-hidden />
              </a>
            </div>
          ) : null}

          {others.length > 0 && (
            <div className="rounded-3xl border border-white/15 bg-white/[0.05] p-5 sm:p-6">
              <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gold">
                <CalendarHeart className="w-4 h-4" aria-hidden /> Tarikh penting
              </p>
              <ul className="mt-3 divide-y divide-white/10">
                {others.map((e) => (
                  <li key={`${e.name}-${e.date}`} className="flex items-center justify-between gap-3 py-2.5">
                    <div className="min-w-0">
                      <p className="font-bold text-white">{e.name}</p>
                      <p className="text-xs text-white/55">
                        {formatMasihi(e.date)} · {e.hijri}
                      </p>
                    </div>
                    <p className="shrink-0 text-right">
                      {e.daysLeft === 0 ? (
                        <span className="font-black text-gold">Hari ini</span>
                      ) : (
                        <>
                          <span className="text-2xl font-black text-gold">{e.daysLeft}</span>
                          <span className="block text-[11px] text-white/55 -mt-1">hari lagi</span>
                        </>
                      )}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[11px] text-white/40">Tarikh anggaran kalendar Hijrah; tarikh rasmi ikut pengisytiharan.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
