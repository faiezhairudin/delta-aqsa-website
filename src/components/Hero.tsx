import React from 'react';
import { ArrowRight, BookOpen, CalendarDays, HandHeart, Landmark, QrCode, Users, Zap } from 'lucide-react';
import { DAYS, INFAK_FUNDS, INFAK_MONTHLY_TARGET, INFAK_NEEDS, formatRM } from '../data';
import type { ClassItem } from '../data';
import type { Photo } from '../galeri';

/** Corak bintang lapan bucu (gaya geometri Islam) untuk latar, sangat halus. */
const STAR_PATTERN = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'><g fill='none' stroke='#c9a13b' stroke-width='0.8'><rect x='20' y='20' width='24' height='24'/><rect x='20' y='20' width='24' height='24' transform='rotate(45 32 32)'/><circle cx='32' cy='32' r='5'/></g></svg>`,
)}")`;

const Glass: React.FC<{ className?: string; children: React.ReactNode }> = ({ className = '', children }) => (
  <div
    className={`rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.35)] p-4 text-white ${className}`}
  >
    {children}
  </div>
);

const CardLabel: React.FC<{ icon: React.ReactNode; children: React.ReactNode }> = ({ icon, children }) => (
  <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-white/70">
    <span className="grid place-items-center w-6 h-6 rounded-full border border-gold/50 text-gold">{icon}</span>
    {children}
  </p>
);

/** Bar kecil macam carta, dari bilangan kelas setiap hari. */
const DayBars: React.FC<{ counts: number[] }> = ({ counts }) => {
  const max = Math.max(1, ...counts);
  return (
    <div className="flex items-end gap-1 h-8" aria-hidden>
      {counts.map((n, i) => (
        <span
          key={DAYS[i]}
          className="w-2 rounded-sm bg-gold/80"
          style={{ height: `${Math.max(12, (n / max) * 100)}%`, opacity: n ? 1 : 0.25 }}
        />
      ))}
    </div>
  );
};

export const Hero: React.FC<{ classes: ClassItem[]; photos: Photo[] }> = ({ classes, photos }) => {
  const bg = photos[0];
  const [gaji, bil] = INFAK_NEEDS;
  const perDay = DAYS.map((d) => classes.filter((c) => c.day === d).length);
  const activeDays = perDay.filter(Boolean).length;

  const cards = {
    target: (
      <Glass>
        <CardLabel icon={<HandHeart className="w-3.5 h-3.5" />}>Keperluan sebulan</CardLabel>
        <p className="mt-2 text-2xl font-black tracking-tight">{formatRM(INFAK_MONTHLY_TARGET)}</p>
        <div className="mt-3 flex h-1.5 rounded-full overflow-hidden bg-white/10">
          {INFAK_NEEDS.map((n, i) => (
            <span
              key={n.label}
              className={i === 0 ? 'bg-gold' : 'bg-emerald-300'}
              style={{ width: `${(n.amount / INFAK_MONTHLY_TARGET) * 100}%` }}
            />
          ))}
        </div>
        <p className="mt-2 text-[11px] text-white/60">Gaji guru + bil surau</p>
      </Glass>
    ),
    gaji: (
      <Glass>
        <CardLabel icon={<Users className="w-3.5 h-3.5" />}>Gaji asatizah</CardLabel>
        <p className="mt-2 text-2xl font-black tracking-tight">
          {formatRM(gaji.amount)}
          <span className="text-xs font-medium text-white/60"> /bulan</span>
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-[11px] text-gold">
          <span className="w-1.5 h-1.5 rounded-full bg-gold" /> Tabung Asatizah
        </p>
      </Glass>
    ),
    bil: (
      <Glass>
        <CardLabel icon={<Zap className="w-3.5 h-3.5" />}>Bil Surau Ar-Rawdhah</CardLabel>
        <p className="mt-2 text-2xl font-black tracking-tight">
          {formatRM(bil.amount)}
          <span className="text-xs font-medium text-white/60"> /bulan</span>
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-[11px] text-emerald-300">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" /> Elektrik &amp; air
        </p>
      </Glass>
    ),
    kelas: (
      <Glass>
        <CardLabel icon={<CalendarDays className="w-3.5 h-3.5" />}>Kelas seminggu</CardLabel>
        <div className="mt-2 flex items-end justify-between gap-4">
          <p className="text-2xl font-black tracking-tight">
            {classes.length}
            <span className="text-xs font-medium text-white/60"> kelas</span>
          </p>
          <DayBars counts={perDay} />
        </div>
        <p className="mt-1 text-[11px] text-white/60">{activeDays} hari seminggu · pagi hingga malam</p>
      </Glass>
    ),
  };

  return (
    <section className="relative -mt-16 md:-mt-20 pt-16 md:pt-20 min-h-[100svh] flex flex-col overflow-hidden bg-brand-dark text-white">
      {/* Latar: gambar kelas jika ada, jika tiada guna kecerunan hijau + cahaya emas + corak geometri. */}
      <div className="absolute inset-0" aria-hidden>
        {bg ? (
          <img src={bg.src} alt="" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_70%_40%,#14704d_0%,#0b4a33_35%,#062e20_70%,#03190f_100%)]" />
        )}
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: STAR_PATTERN, backgroundSize: '64px 64px' }} />
        {/* Sinar cahaya dari atas kanan, macam cahaya pagi masuk ke surau. */}
        <div className="absolute -top-1/4 right-[8%] w-[60%] h-[140%] rotate-[18deg] bg-[linear-gradient(180deg,rgba(243,230,194,0.22)_0%,rgba(243,230,194,0.05)_45%,transparent_75%)] blur-2xl" />
        <div className="absolute -top-1/4 right-[28%] w-[14%] h-[120%] rotate-[18deg] bg-[linear-gradient(180deg,rgba(243,230,194,0.18)_0%,transparent_70%)] blur-xl" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,25,15,0.92)_0%,rgba(3,25,15,0.65)_40%,rgba(3,25,15,0.15)_75%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#03190f] to-transparent" />
      </div>

      <div className="relative flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center py-10 lg:py-16">
        {/* Kiri: mesej utama */}
        <div className="lg:col-span-6">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            <span className="w-8 h-px bg-gold" /> Delta Aq Sar × Surau Ar-Rawdhah
          </p>
          <h1 className="mt-6 text-[2.75rem] sm:text-6xl xl:text-[3.9rem] font-extrabold leading-[1.02] tracking-tight">
            Infak Bulanan,
            <br />
            <span className="text-gold">Pahala Berterusan.</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-white/75 max-w-lg leading-relaxed">
            Kelas Al-Quran di Surau Ar-Rawdhah perlukan {formatRM(INFAK_MONTHLY_TARGET)} sebulan untuk gaji guru dan bil
            surau. Jadilah penyumbang tetap, walaupun RM10 sebulan.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#infak"
              className="inline-flex items-center gap-2 rounded-full bg-gold hover:bg-[#d9b453] text-brand-dark font-bold px-7 py-3.5 transition-colors shadow-[0_0_30px_rgba(201,161,59,0.35)]"
            >
              Saya Nak Infak <ArrowRight className="w-4 h-4" aria-hidden />
            </a>
            <a href="#jadual" className="group inline-flex items-center gap-3 text-sm font-semibold">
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

        {/* Kanan: logo bercahaya di tengah, kad kaca terapung di sekeliling (desktop) */}
        <div className="lg:col-span-6 relative hidden lg:block h-[520px]">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            <g stroke="rgba(243,230,194,0.35)" strokeWidth="0.2" fill="none">
              <path d="M30 22 L42 38" />
              <path d="M78 26 L62 40" />
              <path d="M80 66 L62 58" />
              <path d="M24 74 L40 62" />
            </g>
          </svg>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="absolute -inset-16 rounded-full bg-gold/25 blur-3xl" aria-hidden />
            <div className="relative w-48 h-48 xl:w-56 xl:h-56 rounded-full bg-white overflow-hidden ring-4 ring-gold/60 shadow-[0_0_80px_rgba(201,161,59,0.45)]">
              <div
                role="img"
                aria-label="Logo DELTA AQ SAR"
                className="w-full h-full bg-no-repeat bg-[length:250%] bg-[position:50%_27%]"
                style={{ backgroundImage: 'url(/delta-aq-sar-logo.jpeg)' }}
              />
            </div>
          </div>
          <div className="absolute left-0 top-[2%] w-52 animate-[float_7s_ease-in-out_infinite]">{cards.target}</div>
          <div className="absolute right-0 top-[8%] w-52 animate-[float_8s_ease-in-out_infinite_1s]">{cards.gaji}</div>
          <div className="absolute right-[-2%] top-[60%] w-56 animate-[float_9s_ease-in-out_infinite_0.5s]">{cards.bil}</div>
          <div className="absolute left-[-4%] top-[66%] w-60 animate-[float_8s_ease-in-out_infinite_1.5s]">{cards.kelas}</div>
        </div>

        {/* Telefon: logo kecil + kad dalam grid */}
        <div className="lg:hidden">
          <div className="grid grid-cols-2 gap-3">
            {cards.target}
            {cards.kelas}
            {cards.gaji}
            {cards.bil}
          </div>
        </div>
      </div>

      {/* Jalur bawah: tiga sebab ringkas */}
      <div className="relative border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          {[
            { icon: <QrCode className="w-4 h-4" />, title: `${INFAK_FUNDS.length} tabung infak`, sub: 'DuitNow QR, terus ke akaun surau' },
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
    </section>
  );
};
