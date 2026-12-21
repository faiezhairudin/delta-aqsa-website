import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CalendarDays,
  Clock,
  ExternalLink,
  Facebook,
  History,
  MapPin,
  Megaphone,
  MessageCircle,
  Navigation,
  Radio,
  Share2,
  Video,
} from 'lucide-react';
import { CENTRE_LOCATION, CENTRE_PHONE, DAYS, formatRange, whatsappLink } from '../data';
import type { ClassItem, Day, Subject } from '../data';
import { formatDate } from '../kariah';
import type { Announcement } from '../kariah';
import { addDays, myDateKey, MY_OFFSET_MS } from '../solat';
import {
  SURAU_FB_URL,
  SURAU_NAME,
  fbEmbedUrl,
  fbPagePluginUrl,
  formatSiaranDate,
  siaranStatus,
} from '../siaran';
import type { Broadcast, SiaranStatus } from '../siaran';

const POLL_MS = 60_000;

const goldBtn =
  'inline-flex items-center justify-center gap-2 rounded-full bg-gold hover:bg-[#d9b453] text-brand-dark font-bold px-5 py-3 transition-colors';
const ghostBtn =
  'inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/30 hover:border-gold hover:text-gold text-white font-bold px-5 py-3 transition-colors';

/** Lencana di atas video, ikut keadaan siaran. */
const StatusBadge: React.FC<{ status: SiaranStatus }> = ({ status }) => {
  if (status === 'live')
    return (
      <span className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-1.5 text-sm font-black uppercase tracking-wider text-white">
        <span className="relative flex w-2.5 h-2.5">
          <span className="absolute inset-0 rounded-full bg-white animate-ping opacity-75" />
          <span className="relative w-2.5 h-2.5 rounded-full bg-white" />
        </span>
        Sedang Live
      </span>
    );
  if (status === 'today')
    return (
      <span className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-1.5 text-sm font-black uppercase tracking-wider text-brand-dark">
        <Video className="w-4 h-4" aria-hidden /> Rakaman Kuliah Hari Ini
      </span>
    );
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-sm font-black uppercase tracking-wider text-white">
      <History className="w-4 h-4" aria-hidden /> Rakaman Terakhir
    </span>
  );
};

/** Kelas seterusnya dari jadual (hari ini dan beberapa hari akan datang), waktu Malaysia. */
function upcomingClasses(classes: ClassItem[], now: Date, max = 5) {
  const today = myDateKey(now);
  const nowHHMM = new Date(now.getTime() + MY_OFFSET_MS).toISOString().slice(11, 16);
  const out: { cls: ClassItem; when: string; ongoing: boolean }[] = [];
  for (let i = 0; i < 7 && out.length < max; i++) {
    const key = addDays(today, i);
    const dow = new Date(`${key}T00:00:00Z`).getUTCDay(); // 0 = Ahad
    const day: Day = DAYS[(dow + 6) % 7];
    const items = classes
      .filter((c) => c.day === day && (i > 0 || c.end > nowHHMM))
      .sort((a, b) => a.start.localeCompare(b.start));
    for (const cls of items) {
      if (out.length >= max) break;
      out.push({
        cls,
        when: i === 0 ? 'Hari ini' : i === 1 ? 'Esok' : day,
        ongoing: i === 0 && cls.start <= nowHHMM,
      });
    }
  }
  return out;
}

/** Pemain video Facebook yang diukur ikut lebar sebenar bekas (penting untuk telefon). */
const FbVideo: React.FC<{ broadcast: Broadcast }> = ({ broadcast }) => {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const measure = () => {
      // clientWidth: tanpa garis sempadan, sama dengan saiz iframe.
      const w = el.clientWidth;
      const h = el.clientHeight;
      // Muat semula pemain hanya bila lebar berubah dengan ketara (cth. pusing telefon), bukan setiap skrol.
      setSize((old) => (old && Math.abs(old.w - w) < 24 ? old : { w, h }));
    };
    measure();
    const ro = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(measure, 200);
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
      clearTimeout(timer);
    };
  }, [broadcast.vertical]);

  return (
    <div
      ref={box}
      className={`mt-5 overflow-hidden rounded-3xl border border-white/15 bg-black ${
        broadcast.vertical ? 'mx-auto w-full max-w-[420px] aspect-[9/16]' : 'w-full aspect-video'
      }`}
    >
      {size && (
        <iframe
          key={`${broadcast.url}-${size.w}`}
          title={broadcast.title || `Video kuliah ${SURAU_NAME}`}
          src={fbEmbedUrl(broadcast.url, size.w, size.h)}
          width={size.w}
          height={size.h}
          className="block w-full h-full border-0"
          scrolling="no"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
        />
      )}
    </div>
  );
};

export const SiaranSurau: React.FC<{
  broadcast: Broadcast | null;
  serverNow: string;
  subjects: Subject[];
  classes: ClassItem[];
  announcements: Announcement[];
}> = ({ broadcast: initial, serverNow, subjects, classes, announcements }) => {
  const [broadcast, setBroadcast] = useState(initial);
  const [now, setNow] = useState(() => new Date(serverNow));
  const [pageUrl, setPageUrl] = useState('/surau');
  const [pluginWidth, setPluginWidth] = useState(500);

  // Semak siaran baru setiap minit, supaya "Sedang Live" muncul tanpa perlu muat semula.
  useEffect(() => {
    setNow(new Date());
    setPageUrl(`${window.location.origin}/surau`);
    setPluginWidth(Math.min(500, Math.max(280, window.innerWidth - 48)));
    const tick = async () => {
      setNow(new Date());
      try {
        const res = await fetch('/api/siaran', { cache: 'no-store' });
        if (res.ok) setBroadcast(((await res.json()) as { item: Broadcast | null }).item);
      } catch {
        // Kekalkan siaran yang sedia ada jika rangkaian terputus.
      }
    };
    const timer = setInterval(tick, POLL_MS);
    return () => clearInterval(timer);
  }, []);

  const status = siaranStatus(broadcast, now);
  const subjectName = useMemo(() => new Map(subjects.map((s) => [s.id, s.name])), [subjects]);
  const upcoming = useMemo(() => upcomingClasses(classes, now), [classes, now]);
  const shareText = `Tonton kuliah ${SURAU_NAME} (live & rakaman terkini):\n${pageUrl}`;

  return (
    <>
      <section className="py-8 md:py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-4">
            <span className="rounded-2xl bg-white px-3 py-2 shrink-0">
              <img src="/surau-ar-rawdhah-logo.webp" alt={`Logo ${SURAU_NAME}`} className="h-12 sm:h-14 w-auto" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold uppercase tracking-widest text-gold">Siaran kuliah</p>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">{SURAU_NAME}</h1>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <StatusBadge status={status} />
            {broadcast && (
              <span className="inline-flex items-center gap-1.5 text-sm text-white/70">
                <Clock className="w-4 h-4" aria-hidden />
                {status === 'live' ? 'Bermula ' : ''}
                {formatSiaranDate(broadcast.startedAt)}
              </span>
            )}
          </div>
          {broadcast?.title && <h2 className="mt-3 text-xl sm:text-3xl font-black tracking-tight">{broadcast.title}</h2>}

          {status === 'last' && (
            <p className="mt-4 rounded-2xl border border-gold/50 bg-gold/10 px-4 py-3 text-white/90">
              Siaran hari ini belum bermula. Video di bawah ialah rakaman terakhir. Bila kuliah bermula, siaran live
              akan muncul di sini, atau buka Facebook surau.
            </p>
          )}

          {broadcast ? (
            <FbVideo broadcast={broadcast} />
          ) : (
            <div className="mt-5 rounded-3xl border border-white/15 bg-white/[0.04] p-8 text-center">
              <Radio className="mx-auto w-10 h-10 text-gold" aria-hidden />
              <p className="mt-3 text-lg font-bold">Siaran kuliah akan dipaparkan di sini.</p>
              <p className="mt-1 text-white/70">Sementara itu, tonton siaran dan rakaman di Facebook surau.</p>
            </div>
          )}

          {broadcast && (
            <p className="mt-3 text-sm text-white/60">
              Tiada bunyi? Tekan ikon pembesar suara pada video. Kalau video tersekat di telefon, tekan{' '}
              <b className="text-white/80">Tonton di aplikasi Facebook</b>.
            </p>
          )}

          <div className="mt-5 flex flex-col sm:flex-row flex-wrap gap-3">
            {broadcast && (
              <a href={broadcast.url} target="_blank" rel="noopener noreferrer" className={goldBtn}>
                <ExternalLink className="w-4 h-4" aria-hidden /> Tonton di aplikasi Facebook
              </a>
            )}
            {status !== 'live' && (
              <a href={SURAU_FB_URL} target="_blank" rel="noopener noreferrer" className={broadcast ? ghostBtn : goldBtn}>
                <Facebook className="w-4 h-4" aria-hidden /> Buka Facebook Surau
              </a>
            )}
            <a
              href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={ghostBtn}
            >
              <Share2 className="w-4 h-4" aria-hidden /> Kongsi ke grup WhatsApp
            </a>
          </div>
          <p className="mt-3 text-sm text-white/55">
            Pautan tetap: <span className="font-semibold text-white/80">{pageUrl.replace(/^https?:\/\//, '')}</span>. Simpan
            atau kongsi pautan ini. Video sahaja yang bertukar setiap hari.
          </p>
        </div>
      </section>

      <section className="border-t border-white/10 py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-5">
          <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-5 sm:p-6">
            <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gold">
              <CalendarDays className="w-4 h-4" aria-hidden /> Aktiviti terdekat
            </p>
            {upcoming.length === 0 ? (
              <p className="mt-4 text-white/70">Tiada kelas dalam seminggu ini.</p>
            ) : (
              <ul className="mt-4 divide-y divide-white/10">
                {upcoming.map(({ cls, when, ongoing }, i) => (
                  <li key={`${cls.day}-${cls.start}-${cls.subject}-${i}`} className="py-3 flex gap-3">
                    <span
                      className={`shrink-0 w-20 text-xs font-bold uppercase tracking-wide pt-0.5 ${
                        ongoing ? 'text-red-300' : 'text-gold'
                      }`}
                    >
                      {ongoing ? 'Sedang berlangsung' : when}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-bold">{subjectName.get(cls.subject) ?? cls.subject}</span>
                      <span className="block text-sm text-white/65">
                        {formatRange(cls)} · {cls.teacher}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <a href="/jadual" className="mt-3 inline-flex items-center gap-1.5 font-bold text-gold hover:underline">
              Lihat jadual penuh
            </a>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-5 sm:p-6">
            <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gold">
              <Megaphone className="w-4 h-4" aria-hidden /> Pengumuman
            </p>
            {announcements.length === 0 ? (
              <p className="mt-4 text-white/70">Tiada pengumuman baru.</p>
            ) : (
              <ul className="mt-4 space-y-4">
                {announcements.map((a) => (
                  <li key={a.id}>
                    <p className="text-xs font-semibold text-white/50">{formatDate(a.createdAt)}</p>
                    <p className="font-bold">{a.title}</p>
                    <p className="mt-1 text-sm text-white/75 whitespace-pre-line line-clamp-3">{a.body}</p>
                  </li>
                ))}
              </ul>
            )}
            <a href="/infak" className="mt-4 inline-flex items-center gap-1.5 font-bold text-gold hover:underline">
              Infak untuk surau
            </a>
          </div>

          <div className="md:col-span-2 rounded-3xl border border-white/15 bg-white/[0.04] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center gap-5">
            <div className="flex gap-3 min-w-0 flex-1">
              <MapPin className="w-6 h-6 text-gold shrink-0 mt-0.5" aria-hidden />
              <p className="text-white/80">
                <strong className="block text-white">{SURAU_NAME} · {CENTRE_LOCATION.name}</strong>
                {CENTRE_LOCATION.address}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={whatsappLink(`Assalamualaikum admin. Saya ada pertanyaan tentang kuliah ${SURAU_NAME}.\n`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb757] text-white font-bold px-5 py-3 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden /> WhatsApp {CENTRE_PHONE.display}
              </a>
              <a href={CENTRE_LOCATION.mapsUrl} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
                <MapPin className="w-4 h-4" aria-hidden /> Google Maps
              </a>
              <a href={CENTRE_LOCATION.wazeUrl} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
                <Navigation className="w-4 h-4" aria-hidden /> Waze
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gold">
            <Facebook className="w-4 h-4" aria-hidden /> Terus dari Facebook surau
          </p>
          <p className="mt-2 text-white/70">Hantaran terbaru di halaman Facebook {SURAU_NAME}, dikemas kini sendiri oleh Facebook.</p>
          <div className="mt-5 mx-auto w-full max-w-[500px] overflow-hidden rounded-3xl bg-white">
            <iframe
              title={`Hantaran Facebook ${SURAU_NAME}`}
              src={fbPagePluginUrl(pluginWidth)}
              className="w-full h-[640px] border-0"
              loading="lazy"
              allow="encrypted-media; picture-in-picture; web-share"
            />
          </div>
        </div>
      </section>
    </>
  );
};
