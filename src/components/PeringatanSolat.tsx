import React, { useEffect, useRef, useState } from 'react';
import { Bell, BellOff, Share, Volume2, X } from 'lucide-react';
import { disable, enable, hasActiveSubscription, isOn, playChime, support } from '../peringatan';
import type { PeringatanSupport } from '../peringatan';

type State = 'memuat' | 'mati' | 'hidup' | 'laman-sahaja' | 'ditolak';

/** Butang "Hidupkan peringatan" masuk waktu solat, dengan panduan iPhone (Tambah ke Skrin Utama). */
export const PeringatanSolat: React.FC = () => {
  const [sup, setSup] = useState<PeringatanSupport | null>(null);
  const [state, setState] = useState<State>('memuat');
  const [busy, setBusy] = useState(false);
  const iosDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const s = support();
    setSup(s);
    if (!isOn()) {
      setState('Notification' in window && Notification.permission === 'denied' ? 'ditolak' : 'mati');
      return;
    }
    // Peringatan pernah dihidupkan: semak sama ada push benar-benar aktif.
    let cancelled = false;
    void hasActiveSubscription().then((ok) => !cancelled && setState(ok ? 'hidup' : 'laman-sahaja'));
    return () => {
      cancelled = true;
    };
  }, []);

  if (sup === null || state === 'memuat') return null;

  const turnOn = async () => {
    if (sup === 'ios-perlu-skrin-utama') return iosDialog.current?.showModal();
    setBusy(true);
    const result = await enable();
    setBusy(false);
    if (result === 'ditolak') setState('ditolak');
    else {
      setState(result === 'penuh' ? 'hidup' : 'laman-sahaja');
      playChime();
    }
  };

  const turnOff = async () => {
    setBusy(true);
    await disable();
    setBusy(false);
    setState('mati');
  };

  if (sup === 'tidak-disokong') return null;

  return (
    <div className="w-full sm:w-auto">
      {state === 'hidup' || state === 'laman-sahaja' ? (
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-gold/15 border border-gold/60 text-gold font-bold px-4 py-2 text-sm">
            <Bell className="w-4 h-4" aria-hidden /> Peringatan aktif
          </span>
          <button
            type="button"
            onClick={playChime}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/25 hover:border-white px-3 py-2 text-sm font-semibold"
          >
            <Volume2 className="w-4 h-4" aria-hidden /> Uji bunyi
          </button>
          <button
            type="button"
            onClick={turnOff}
            disabled={busy}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-white/60 hover:text-white"
          >
            <BellOff className="w-4 h-4" aria-hidden /> Matikan
          </button>
          {state === 'laman-sahaja' && (
            <p className="w-full text-xs text-white/55">
              Buat masa ini peringatan hanya berbunyi bila laman ini sedang dibuka.{' '}
              <button type="button" onClick={turnOn} disabled={busy} className="font-bold text-gold underline">
                Cuba lagi
              </button>
            </p>
          )}
        </div>
      ) : state === 'ditolak' ? (
        <p className="text-xs text-white/60 max-w-xs">
          Notifikasi disekat untuk laman ini. Buka tetapan pelayar (ikon mangga di sebelah alamat) dan benarkan
          Notifikasi, kemudian muat semula.
        </p>
      ) : (
        <button
          type="button"
          onClick={turnOn}
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-full bg-gold hover:bg-[#d9b453] text-brand-dark font-bold px-4 py-2 text-sm transition-colors disabled:opacity-60"
        >
          <Bell className="w-4 h-4" aria-hidden /> {busy ? 'Sedang hidupkan…' : 'Hidupkan peringatan solat'}
        </button>
      )}

      <dialog
        ref={iosDialog}
        aria-labelledby="tajuk-ios"
        onClick={(e) => e.target === e.currentTarget && iosDialog.current?.close()}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-gold/50 bg-brand-dark p-0 text-white shadow-2xl backdrop:bg-black/75"
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/15 px-5 py-3">
          <h2 id="tajuk-ios" className="text-lg font-extrabold text-gold">
            Peringatan di iPhone
          </h2>
          <button
            type="button"
            aria-label="Tutup"
            onClick={() => iosDialog.current?.close()}
            className="grid size-10 place-items-center rounded-full border border-white/20 hover:bg-white/15"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>
        <ol className="px-5 py-4 space-y-3 list-decimal pl-10 marker:font-bold marker:text-gold">
          <li>
            Tekan butang Kongsi <Share className="inline w-4 h-4 -mt-1 text-gold" aria-label="Kongsi" /> di bawah Safari.
          </li>
          <li>
            Pilih <b>Tambah ke Skrin Utama</b> (Add to Home Screen), kemudian <b>Tambah</b>.
          </li>
          <li>Buka laman dari ikon DELTA AQ SAR di skrin utama.</li>
          <li>
            Tekan <b>Hidupkan peringatan solat</b> sekali lagi dan benarkan notifikasi.
          </li>
        </ol>
        <p className="px-5 pb-5 text-sm text-white/60">Ini syarat Apple: notifikasi laman web hanya untuk laman di skrin utama.</p>
      </dialog>
    </div>
  );
};
