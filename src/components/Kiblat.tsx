import React, { useEffect, useRef, useState } from 'react';
import { Compass, MapPin, Navigation, RotateCw } from 'lucide-react';

/** Kaabah, Makkah. */
const KAABA = { lat: 21.422487, lng: 39.826206 };
/** Surau Ar-Rawdhah, Seksyen 30 Shah Alam. */
const SURAU = { lat: 3.0, lng: 101.53 };

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

/** Arah kiblat (darjah dari Utara benar, ikut jam) dari satu titik. */
export function qiblaBearing(lat: number, lng: number) {
  const φ = rad(lat);
  const Δλ = rad(KAABA.lng - lng);
  const y = Math.sin(Δλ);
  const x = Math.cos(φ) * Math.tan(rad(KAABA.lat)) - Math.sin(φ) * Math.cos(Δλ);
  return (deg(Math.atan2(y, x)) + 360) % 360;
}

/** Jarak ke Kaabah (km). */
function distanceKm(lat: number, lng: number) {
  const a =
    Math.sin(rad(KAABA.lat - lat) / 2) ** 2 +
    Math.cos(rad(lat)) * Math.cos(rad(KAABA.lat)) * Math.sin(rad(KAABA.lng - lng) / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

type OrientationEventWithCompass = DeviceOrientationEvent & { webkitCompassHeading?: number };
type PermissionCapable = { requestPermission?: () => Promise<'granted' | 'denied'> };

const FACING_TOLERANCE = 5; // darjah: dianggap sudah menghadap kiblat

/** Beza sudut terkecil -180..180. */
const angleDiff = (a: number, b: number) => ((((a - b) % 360) + 540) % 360) - 180;

/**
 * Kompas kiblat. Di telefon, guna penderia kompas (iPhone perlu izin bila tekan butang).
 * Di komputer, tunjuk darjah kiblat dengan Utara di atas.
 */
export const Kiblat: React.FC = () => {
  const [place, setPlace] = useState<{ lat: number; lng: number; label: string }>({ ...SURAU, label: 'Surau Ar-Rawdhah, Shah Alam' });
  const [heading, setHeading] = useState<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'on' | 'denied' | 'none'>('idle');
  const [locating, setLocating] = useState(false);
  const smooth = useRef<number | null>(null);
  const buzzed = useRef(false);

  const qibla = qiblaBearing(place.lat, place.lng);
  const km = Math.round(distanceKm(place.lat, place.lng));

  // Penderia hanya didengar selepas pengguna tekan "Hidupkan kompas".
  useEffect(() => {
    if (status !== 'on') return;
    let gotAbsolute = false;
    const screenAngle = () => (typeof screen !== 'undefined' && screen.orientation ? screen.orientation.angle : 0);
    const apply = (h: number) => {
      const prev = smooth.current;
      // Lancarkan sedikit supaya jarum tak bergegar. Nilai tidak dibalut ke 0-360 supaya
      // animasi dail ambil jalan terpendek bila melintasi Utara (359° -> 1°).
      const next = prev === null ? h : prev + angleDiff(h, prev) * 0.25;
      smooth.current = next;
      setHeading(next);
    };
    const onIos = (e: Event) => {
      const ev = e as OrientationEventWithCompass;
      if (typeof ev.webkitCompassHeading === 'number') apply((ev.webkitCompassHeading + screenAngle()) % 360);
    };
    const onAbsolute = (e: Event) => {
      const ev = e as DeviceOrientationEvent;
      if (ev.alpha === null) return;
      gotAbsolute = true;
      apply((360 - ev.alpha + screenAngle()) % 360);
    };
    const onRelative = (e: Event) => {
      const ev = e as OrientationEventWithCompass;
      if (typeof ev.webkitCompassHeading === 'number') return onIos(e);
      if (!gotAbsolute && ev.absolute && ev.alpha !== null) apply((360 - ev.alpha + screenAngle()) % 360);
    };
    window.addEventListener('deviceorientationabsolute', onAbsolute);
    window.addEventListener('deviceorientation', onRelative);
    const noSensor = setTimeout(() => smooth.current === null && setStatus('none'), 3000);
    return () => {
      clearTimeout(noSensor);
      window.removeEventListener('deviceorientationabsolute', onAbsolute);
      window.removeEventListener('deviceorientation', onRelative);
    };
  }, [status]);

  const facing = heading !== null && Math.abs(angleDiff(qibla, heading)) <= FACING_TOLERANCE;
  const qiblaDirection = ['Utara', 'Timur Laut', 'Timur', 'Tenggara', 'Selatan', 'Barat Daya', 'Barat', 'Barat Laut'][
    Math.round(qibla / 45) % 8
  ];
  useEffect(() => {
    if (facing && !buzzed.current) {
      buzzed.current = true;
      navigator.vibrate?.(80);
    } else if (!facing) buzzed.current = false;
  }, [facing]);

  const start = async () => {
    const DOE = (typeof DeviceOrientationEvent !== 'undefined' ? DeviceOrientationEvent : undefined) as
      | (typeof DeviceOrientationEvent & PermissionCapable)
      | undefined;
    if (!DOE) return setStatus('none');
    if (typeof DOE.requestPermission === 'function') {
      try {
        if ((await DOE.requestPermission()) !== 'granted') return setStatus('denied');
      } catch {
        return setStatus('denied');
      }
    }
    smooth.current = null;
    setStatus('on');
  };

  const useMyLocation = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPlace({ lat: pos.coords.latitude, lng: pos.coords.longitude, label: 'Lokasi anda' });
        setLocating(false);
      },
      () => setLocating(false),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 },
    );
  };

  // Dail berputar ikut arah telefon supaya "U" sentiasa tunjuk Utara sebenar.
  const dialRotation = heading === null ? 0 : -heading;
  const turn = heading === null ? null : angleDiff(qibla, heading);

  return (
    <section className="py-12 md:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gold">
          <Compass className="w-4 h-4" aria-hidden /> Arah kiblat
        </p>
        <h1 className="mt-2 text-3xl sm:text-5xl font-black tracking-tight">
          {Math.round(qibla)}° <span className="text-white/60 text-2xl sm:text-3xl font-bold">dari Utara</span>
        </h1>
        <p className="mt-2 text-sm sm:text-base text-white/70">
          <MapPin className="inline w-4 h-4 mr-1 -mt-0.5 text-gold" aria-hidden /> {place.label} · {km.toLocaleString('en-MY')} km ke Kaabah
        </p>

        <div className="mt-4 min-h-[3.5rem] grid place-items-center" aria-live="polite">
          {status === 'on' && turn !== null ? (
            facing ? (
              <p className="text-2xl font-black text-gold">Anda menghadap kiblat ✓</p>
            ) : (
              <p className="text-xl font-bold">
                Pusing ke {turn > 0 ? 'kanan' : 'kiri'} {Math.abs(Math.round(turn))}°
              </p>
            )
          ) : status === 'on' ? (
            <p className="text-white/70">Membaca kompas…</p>
          ) : status === 'denied' ? (
            <p className="text-white/75">Izin kompas ditolak. Buka semula laman ini dan tekan "Benarkan" bila ditanya.</p>
          ) : status === 'none' ? (
            <p className="text-white/75">
              Peranti ini tiada kompas. Gunakan darjah di atas: halakan {Math.round(qibla)}° dari Utara (lebih kurang arah{' '}
              {qiblaDirection.toLowerCase()}).
            </p>
          ) : (
            <p className="text-white/70">Di telefon, tekan butang di bawah dan pegang telefon mendatar.</p>
          )}
        </div>

        {/* Kompas */}
        <div className="relative mx-auto mt-6 w-[min(72vw,340px)] aspect-square">
          {/* Penanda tetap di atas: arah depan telefon */}
          <div className="absolute left-1/2 -top-3 -translate-x-1/2 z-10 w-0 h-0 border-x-[10px] border-x-transparent border-t-[16px] border-t-white" aria-hidden />
          <div
            className={`absolute inset-0 rounded-full border-4 transition-colors ${facing ? 'border-gold bg-gold/15' : 'border-white/20 bg-white/[0.04]'}`}
            style={{ transform: `rotate(${dialRotation}deg)`, transition: 'transform 120ms linear' }}
          >
            {/* Tanda setiap 30° */}
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className="absolute inset-0" style={{ transform: `rotate(${i * 30}deg)` }} aria-hidden>
                <div className={`mx-auto mt-1.5 w-0.5 ${i % 3 === 0 ? 'h-4 bg-white/70' : 'h-2.5 bg-white/30'}`} />
              </div>
            ))}
            {[
              ['U', 0],
              ['T', 90],
              ['S', 180],
              ['B', 270],
            ].map(([l, a]) => (
              <div key={l} className="absolute inset-0" style={{ transform: `rotate(${a}deg)` }} aria-hidden>
                <p
                  className={`mx-auto mt-6 w-6 text-center font-black ${l === 'U' ? 'text-red-400' : 'text-white/70'}`}
                  style={{ transform: `rotate(${-(a as number) - dialRotation}deg)` }}
                >
                  {l}
                </p>
              </div>
            ))}
            {/* Jarum kiblat + Kaabah */}
            <div className="absolute inset-0" style={{ transform: `rotate(${qibla}deg)` }}>
              <div className="absolute left-1/2 top-[14%] bottom-1/2 -translate-x-1/2 w-1.5 rounded-full bg-gold" />
              <div
                className="absolute left-1/2 top-[5%] w-11 h-11 overflow-hidden rounded-md bg-black border-2 border-gold shadow-lg"
                style={{ transform: `translateX(-50%) rotate(${-qibla - dialRotation}deg)` }}
              >
                <span className="absolute inset-x-0 top-2 h-1.5 bg-gold" aria-hidden />
                <span className="sr-only">Kaabah</span>
              </div>
            </div>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-gold border-4 border-brand-dark" />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {status !== 'on' && (
            <button
              type="button"
              onClick={start}
              className="inline-flex items-center gap-2 rounded-full bg-gold hover:bg-[#d9b453] text-brand-dark font-bold px-6 py-3 transition-colors"
            >
              <Navigation className="w-4 h-4" aria-hidden /> Hidupkan kompas
            </button>
          )}
          {place.label !== 'Lokasi anda' && (
            <button
              type="button"
              onClick={useMyLocation}
              disabled={locating}
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 hover:border-gold hover:text-gold font-bold px-6 py-3 transition-colors disabled:opacity-60"
            >
              <RotateCw className={`w-4 h-4 ${locating ? 'animate-spin' : ''}`} aria-hidden /> Guna lokasi saya
            </button>
          )}
        </div>

        <ul className="mt-8 text-left text-sm text-white/65 space-y-1.5 max-w-md mx-auto list-disc pl-5">
          <li>Pegang telefon mendatar, jauh dari besi, magnet atau peti sejuk.</li>
          <li>Jika arah melompat-lompat, gerakkan telefon membentuk angka 8 beberapa kali untuk kalibrasi.</li>
          <li>Kompas telefon ialah panduan. Di surau dan masjid, ikut arah saf.</li>
        </ul>
      </div>
    </section>
  );
};
