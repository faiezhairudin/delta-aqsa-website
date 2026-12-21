import React, { useRef, useState } from 'react';
import { ArrowRight, BookOpen, Eye, HandHeart, Landmark, Target, X } from 'lucide-react';
import { INFAK_MONTHLY_TARGET, MISI, PENGERUSI, VISI, formatRM } from '../data';
import type { ClassItem } from '../data';

/** Corak bintang lapan bucu (gaya geometri Islam) untuk latar, sangat halus. */
const STAR_PATTERN = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'><g fill='none' stroke='#c9a13b' stroke-width='0.8'><rect x='20' y='20' width='24' height='24'/><rect x='20' y='20' width='24' height='24' transform='rotate(45 32 32)'/><circle cx='32' cy='32' r='5'/></g></svg>`,
)}")`;

const MISI_RINGKAS = ['Pengajian tersusun & berperingkat', 'Insan berilmu & beradab', 'Membimbing masyarakat'];

type Tab = 'visi' | 'misi';

const Glass: React.FC<{ className?: string; children: React.ReactNode }> = ({ className = '', children }) => (
  <div
    className={`rounded-2xl border border-white/15 bg-brand-dark/60 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.35)] p-4 text-white ${className}`}
  >
    {children}
  </div>
);

const CardLabel: React.FC<{ icon: React.ReactNode; children: React.ReactNode }> = ({ icon, children }) => (
  <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-gold">
    <span className="grid place-items-center w-6 h-6 rounded-full border border-gold/50">{icon}</span>
    {children}
  </p>
);

/** Potret Ustaz Rusdi di depan bangunan pusat, dengan cahaya emas di belakang. */
const Portrait: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`relative overflow-hidden rounded-[2rem] border border-white/15 bg-brand ${className}`}>
    <img
      src="/pusat-pengajian/bangunan-delta-ilmu.webp"
      alt="Bangunan pusat pengajian DELTA ILMU AQ-SAR"
      width={1080}
      height={810}
      decoding="async"
      className="absolute inset-0 w-full h-full object-cover object-left opacity-45"
    />
    <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,46,32,0.2)_0%,rgba(6,46,32,0.75)_60%,rgba(6,46,32,0.9)_100%)]" aria-hidden />
    <div className="absolute right-[4%] bottom-[8%] w-[70%] aspect-square rounded-full bg-gold/30 blur-3xl" aria-hidden />
    <img
      src={PENGERUSI.portrait}
      alt={`Potret ${PENGERUSI.name}`}
      width={780}
      height={1067}
      fetchPriority="high"
      className="absolute bottom-0 right-0 h-[94%] w-auto max-w-[62%] object-contain object-right-bottom drop-shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
    />
    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-brand-dark/90 to-transparent" aria-hidden />
    <div className="absolute left-4 bottom-4 sm:left-6 sm:bottom-6 flex items-center gap-3">
      <img
        src="/pusat-pengajian/logo-surau-ar-rawdhah-kecil.webp"
        alt="Logo Surau Ar-Rawdhah"
        width={160}
        height={113}
        className="w-14 sm:w-16 h-auto rounded-xl bg-white p-1 shrink-0"
      />
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">{PENGERUSI.role}</p>
        <p className="text-xl sm:text-2xl font-extrabold leading-tight">{PENGERUSI.name}</p>
      </div>
    </div>
  </div>
);

export const Hero: React.FC<{ classes: ClassItem[] }> = ({ classes }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState<Tab>('visi');

  const open = (t: Tab) => {
    setTab(t);
    dialogRef.current?.showModal();
  };

  const readMore = (t: Tab) => (
    <button
      type="button"
      onClick={() => open(t)}
      aria-haspopup="dialog"
      className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-gold hover:text-gold-light"
    >
      Baca penuh <ArrowRight className="w-3.5 h-3.5" aria-hidden />
    </button>
  );

  const visiCard = (
    <Glass>
      <CardLabel icon={<Eye className="w-3.5 h-3.5" />}>Visi</CardLabel>
      <p className="mt-2 text-sm leading-relaxed text-white/85 line-clamp-4">{VISI}</p>
      {readMore('visi')}
    </Glass>
  );

  const misiCard = (
    <Glass>
      <CardLabel icon={<Target className="w-3.5 h-3.5" />}>Misi</CardLabel>
      <ol className="mt-2 space-y-1.5 text-sm font-semibold">
        {MISI_RINGKAS.map((m, i) => (
          <li key={m} className="flex gap-2">
            <span className="text-gold">{i + 1}.</span> {m}
          </li>
        ))}
      </ol>
      {readMore('misi')}
    </Glass>
  );

  return (
    <section className="relative -mt-16 md:-mt-20 pt-16 md:pt-20 lg:min-h-[100svh] flex flex-col overflow-hidden bg-brand-dark text-white">
      {/* Latar: kecerunan hijau + cahaya emas + corak geometri, sama tona dengan seluruh laman. */}
      <div className="absolute inset-0" aria-hidden>
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_70%_40%,#14704d_0%,#0b4a33_35%,#062e20_75%)]" />
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: STAR_PATTERN, backgroundSize: '64px 64px' }} />
        <div className="absolute -top-1/4 right-[8%] w-[60%] h-[140%] rotate-[18deg] bg-[linear-gradient(180deg,rgba(243,230,194,0.22)_0%,rgba(243,230,194,0.05)_45%,transparent_75%)] blur-2xl" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,46,32,0.9)_0%,rgba(6,46,32,0.55)_40%,rgba(6,46,32,0)_75%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-brand-dark to-transparent" />
      </div>

      <div className="relative flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center py-6 sm:py-10 lg:py-16">
        {/* Kiri: mesej utama */}
        <div className="lg:col-span-6">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            <span className="w-8 h-px bg-gold" /> Delta Aq Sar × Surau Ar-Rawdhah
          </p>
          <h1 className="mt-4 sm:mt-6 text-[2.4rem] sm:text-6xl xl:text-[3.9rem] font-extrabold leading-[1.02] tracking-tight">
            Infak Bulanan,
            <br />
            <span className="text-gold">Pahala Berterusan.</span>
          </h1>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg text-white/75 max-w-lg leading-relaxed">
            Kelas Al-Quran di Surau Ar-Rawdhah perlukan {formatRM(INFAK_MONTHLY_TARGET)} sebulan untuk gaji guru dan bil
            surau. Jadilah penyumbang tetap, walaupun RM10 sebulan.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#infak"
              className="inline-flex items-center gap-2 rounded-full bg-gold hover:bg-[#d9b453] text-brand-dark font-bold px-7 py-3.5 transition-colors shadow-[0_0_30px_rgba(201,161,59,0.35)]"
            >
              Saya Nak Infak <ArrowRight className="w-4 h-4" aria-hidden />
            </a>
            <a href="/jadual" className="group hidden sm:inline-flex items-center gap-3 text-sm font-semibold">
              <span className="grid place-items-center w-11 h-11 rounded-full border border-white/40 group-hover:border-gold group-hover:text-gold transition-colors">
                <BookOpen className="w-4 h-4" aria-hidden />
              </span>
              <span className="leading-tight">
                Lihat Jadual Kelas
                <span className="block text-xs font-normal text-white/60">{classes.length} kelas seminggu</span>
              </span>
            </a>
          </div>
        </div>

        {/* Kanan (desktop): potret pengerusi, visi & misi terapung di tepi */}
        <div className="lg:col-span-6 relative hidden lg:block h-[560px]">
          <div className="absolute right-0 top-0 bottom-0 w-[86%]">
            <Portrait className="h-full" />
          </div>
          <div className="absolute left-0 top-[6%] w-64 animate-[float_8s_ease-in-out_infinite]">{visiCard}</div>
          <div className="absolute left-0 top-[46%] w-60 animate-[float_9s_ease-in-out_infinite_1s]">{misiCard}</div>
        </div>

        {/* Telefon: potret, kemudian visi & misi bersebelahan */}
        <div className="lg:hidden">
          <Portrait className="aspect-[4/3.4] w-full" />
          <div className="mt-3 grid grid-cols-2 gap-3">
            {(['visi', 'misi'] as Tab[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => open(t)}
                aria-haspopup="dialog"
                className="min-h-12 rounded-full bg-gold hover:bg-[#d9b453] text-brand-dark font-extrabold capitalize transition-colors"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Jalur bawah: tiga sebab ringkas */}
      <div className="relative border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          {[
            { icon: <HandHeart className="w-4 h-4" />, title: `${formatRM(INFAK_MONTHLY_TARGET)} sebulan`, sub: 'Gaji guru + bil surau' },
            { icon: <BookOpen className="w-4 h-4" />, title: 'Talaqqi, Tahsin & Hafazan', sub: 'Membina jiwa berpandukan wahyu' },
            { icon: <Landmark className="w-4 h-4" />, title: 'Surau Ar-Rawdhah', sub: 'Seksyen 30, Shah Alam' },
          ].map((f) => (
            <div key={f.title} className="flex items-center gap-3">
              <span className="grid place-items-center w-9 h-9 rounded-full border border-white/20 text-gold shrink-0">{f.icon}</span>
              <div>
                <p className="font-semibold">{f.title}</p>
                <p className="text-xs text-white/55">{f.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="tajuk-visi-misi"
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
        className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-2xl border border-gold/50 bg-brand-dark p-0 text-white shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
      >
        <div className="sticky top-0 flex items-center justify-between gap-4 border-b border-white/15 bg-brand-dark px-5 py-3 sm:px-7">
          <div className="flex gap-2" role="tablist">
            {(['visi', 'misi'] as Tab[]).map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`rounded-full px-4 py-1.5 text-sm font-extrabold capitalize transition-colors ${
                  tab === t ? 'bg-gold text-brand-dark' : 'text-white/70 hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Tutup"
            onClick={() => dialogRef.current?.close()}
            className="grid size-11 shrink-0 place-items-center rounded-full border border-white/20 hover:bg-white/15"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>
        <div className="px-5 py-5 sm:px-7 text-base sm:text-lg leading-relaxed text-white/90">
          <h2 id="tajuk-visi-misi" className="text-3xl font-extrabold text-gold-light capitalize">
            {tab}
          </h2>
          {tab === 'visi' ? (
            <p className="mt-3">{VISI}</p>
          ) : (
            <ol className="mt-3 list-decimal space-y-3 pl-6 marker:font-bold marker:text-gold">
              {MISI.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ol>
          )}
        </div>
      </dialog>
    </section>
  );
};
