import React, { useEffect, useRef, useState } from 'react';
import { Bell, BellOff, Moon, Share, X } from 'lucide-react';
import { TAHAJUD_ASAL } from '../amalan';
import type { TahajudPilihan } from '../amalan';
import { hentiAzan, mainAzan } from '../azan';
import { ButangAzan } from './AmalanWaktu';
import { disable, enable, getTahajud, hasActiveSubscription, isOn, playChime, setTahajud, support } from '../peringatan';
import type { PeringatanSupport } from '../peringatan';

type State = 'memuat' | 'mati' | 'hidup' | 'laman-sahaja' | 'ditolak';

const MASA: { value: TahajudPilihan['masa']; label: string }[] = [
  { value: '', label: 'Tutup' },
  { value: '04:30', label: '4.30 pagi' },
  { value: '05:00', label: '5.00 pagi' },
];
function Pilihan<T extends string>({
  legend,
  options,
  value,
  disabled,
  onChange,
}: {
  legend: string;
  options: { value: T; label: string }[];
  value: T;
  disabled: boolean;
  onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={legend} className="flex flex-wrap items-center gap-2">
      <span className="w-full text-sm text-white/70">{legend}</span>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          disabled={disabled}
          onClick={() => onChange(o.value)}
          className={`rounded-full border px-3 py-1.5 text-sm font-bold transition-colors ${
            value === o.value ? 'border-gold bg-gold text-brand-dark' : 'border-white/25 text-white hover:border-white'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/**
 * Peringatan tahajud (4.30 / 5.00 pagi) dengan selawat. Sentiasa dipaparkan, walaupun notifikasi belum
 * dihidupkan: memilih masa akan hidupkan notifikasi sekali.
 */
const PeringatanTahajud: React.FC<{ aktif: boolean; bolehNotifikasi: boolean; hidupkan: () => Promise<boolean> }> = ({
  aktif,
  bolehNotifikasi,
  hidupkan,
}) => {
  const [pilihan, setPilihan] = useState<TahajudPilihan>(TAHAJUD_ASAL);
  const [busy, setBusy] = useState(false);
  const [gagal, setGagal] = useState(false);
  useEffect(() => setPilihan(getTahajud()), []);

  const tukar = async (baru: TahajudPilihan) => {
    const lama = pilihan;
    setPilihan(baru);
    setBusy(true);
    // Pengguna tidak benarkan notifikasi, atau iPhone perlu panduan Skrin Utama dahulu: bukan ralat simpan.
    const dihidupkan = aktif || !baru.masa || (await hidupkan());
    const ok = dihidupkan && (await setTahajud(baru));
    setBusy(false);
    setGagal(dihidupkan && !ok);
    if (!ok) setPilihan(lama);
  };

  /** Pilih masa: terus perdengarkan selawat, supaya pengguna tahu bunyi yang akan keluar. */
  const pilihMasa = (masa: TahajudPilihan['masa']) => {
    if (masa) void mainAzan('selawat');
    else hentiAzan();
    void tukar({ masa });
  };

  return (
    <div className="mt-3 w-full rounded-2xl border border-white/15 bg-white/[0.04] p-4 space-y-3">
      <p className="inline-flex items-center gap-2 font-bold text-white">
        <Moon className="w-4 h-4 text-gold" aria-hidden /> Peringatan tahajud
      </p>
      <p className="text-sm text-white/70">Selawat dimainkan bila notifikasi ditekan, atau terus jika laman ini sedang dibuka.</p>
      {bolehNotifikasi ? (
        <Pilihan legend="Masa" options={MASA} value={aktif || busy ? pilihan.masa : ''} disabled={busy} onChange={pilihMasa} />
      ) : (
        <p className="text-sm text-gold">
          Pelayar ini tidak menyokong notifikasi. Buka laman ini di Chrome atau Safari untuk peringatan azan dan tahajud.
        </p>
      )}
      <ButangAzan jenis="selawat" />
      {gagal && <p className="text-xs text-gold">Tidak dapat simpan. Semak internet dan cuba lagi.</p>}
    </div>
  );
};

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

  /** Pulangkan true jika peringatan berjaya dihidupkan. */
  const turnOn = async (loceng = true): Promise<boolean> => {
    if (sup === 'ios-perlu-skrin-utama') {
      iosDialog.current?.showModal();
      return false;
    }
    setBusy(true);
    const result = await enable();
    setBusy(false);
    if (result === 'ditolak') {
      setState('ditolak');
      return false;
    }
    setState(result === 'penuh' ? 'hidup' : 'laman-sahaja');
    if (loceng) playChime();
    return true;
  };

  const turnOff = async () => {
    setBusy(true);
    hentiAzan();
    await disable();
    setBusy(false);
    setState('mati');
  };

  const aktif = state === 'hidup' || state === 'laman-sahaja';
  const tahajud = (
    <PeringatanTahajud aktif={aktif} bolehNotifikasi={sup !== 'tidak-disokong'} hidupkan={() => turnOn(false)} />
  );
  if (sup === 'tidak-disokong') return <div className="w-full">{tahajud}</div>;

  return (
    <div className="w-full">
      {aktif ? (
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-gold/15 border border-gold/60 text-gold font-bold px-4 py-2 text-sm">
            <Bell className="w-4 h-4" aria-hidden /> Peringatan aktif
          </span>
          <button
            type="button"
            onClick={turnOff}
            disabled={busy}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-white/60 hover:text-white"
          >
            <BellOff className="w-4 h-4" aria-hidden /> Matikan
          </button>
          <p className="w-full text-xs text-white/55">
            Bila masuk waktu, telefon berbunyi macam notifikasi biasa. Tekan notifikasi itu untuk dengar azan penuh. Azan
            berbunyi sendiri jika laman ini sedang dibuka.
          </p>
          {state === 'laman-sahaja' && (
            <p className="w-full text-xs text-white/55">
              Buat masa ini peringatan hanya berbunyi bila laman ini sedang dibuka.{' '}
              <button type="button" onClick={() => turnOn()} disabled={busy} className="font-bold text-gold underline">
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
          onClick={() => turnOn()}
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-full bg-gold hover:bg-[#d9b453] text-brand-dark font-bold px-4 py-2 text-sm transition-colors disabled:opacity-60"
        >
          <Bell className="w-4 h-4" aria-hidden /> {busy ? 'Sedang hidupkan…' : 'Hidupkan notifikasi azan'}
        </button>
      )}
      {tahajud}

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
            Tekan <b>Hidupkan notifikasi azan</b> sekali lagi dan benarkan notifikasi.
          </li>
        </ol>
        <p className="px-5 pb-5 text-sm text-white/60">Ini syarat Apple: notifikasi laman web hanya untuk laman di skrin utama.</p>
      </dialog>
    </div>
  );
};
