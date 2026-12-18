import React, { useState } from 'react';
import { CheckCircle2, UserPlus } from 'lucide-react';
import { getMyCode, getReferrer, setMyCode } from '../refTracking';
import { ShareCard } from './ShareCard';

const input =
  'w-full rounded-2xl border border-white/20 bg-white/5 text-white placeholder:text-white/40 px-4 py-3 text-base focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30';

const empty = { name: '', address: '', phone: '', email: '', website: '' };

/** Borang awam: daftar sebagai ahli kariah untuk terima pengumuman & seruan infak bulanan. */
export const DaftarKariah: React.FC = () => {
  const [form, setForm] = useState(empty);
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<null | 'new' | 'already'>(null);
  const [code, setCode] = useState<string | null>(null);

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch('/api/daftar', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...form, consent, ref: getMyCode() ?? getReferrer() }),
      });
      const data: any = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Gagal daftar. Cuba lagi.');
      setDone(data.already ? 'already' : 'new');
      setCode(data.refCode ?? null);
      // Daftar orang lain di telefon yang sama: pautan & markah kekal milik orang pertama.
      if (data.refCode && !getMyCode()) setMyCode(data.refCode);
      setForm(empty);
      setConsent(false);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="daftar" className="border-t border-white/10 py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-gold">Ahli kariah</p>
          <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Daftar sebagai ahli kariah.
          </h2>
          <p className="mt-4 text-lg text-white/80">
            Percuma. Anda akan terima pengumuman surau dan seruan infak setiap bulan, terus ke WhatsApp atau e-mel anda.
          </p>
          <ul className="mt-6 space-y-2 text-white/80">
            <li>• Pengumuman kelas, kuliah dan program Ramadan</li>
            <li>• Peringatan infak bulanan untuk gaji guru dan bil surau</li>
            <li>• Pautan kongsi sendiri untuk game Juara Kongsi</li>
            <li>• Maklumat anda hanya untuk kegunaan DELTA AQ SAR & Surau Ar-Rawdhah</li>
          </ul>
        </div>

        <div className="rounded-3xl bg-white/[0.06] backdrop-blur-sm border border-white/15 text-white p-6 sm:p-8 shadow-2xl">
          {done ? (
            <div className="text-center py-2">
              <CheckCircle2 className="w-14 h-14 text-gold mx-auto" />
              <p className="mt-4 text-2xl font-black text-white">
                {done === 'new' ? 'Terima kasih, anda sudah berdaftar!' : 'Nombor ini sudah berdaftar.'}
              </p>
              <p className="mt-2 text-white/70">
                {code
                  ? 'Langkah seterusnya: kongsi seruan infak kepada keluarga dan kawan. Setiap orang yang daftar melalui pautan anda = 1 markah dalam Juara Kongsi.'
                  : done === 'new'
                    ? 'InsyaAllah kami akan hubungi anda setiap bulan dengan pengumuman terbaru.'
                    : 'Terima kasih. Anda sudah dalam senarai ahli kariah kami.'}
              </p>
              {code && (
                <div className="mt-5">
                  <ShareCard code={code} />
                </div>
              )}
              <button onClick={() => setDone(null)} className="mt-6 text-gold font-bold underline">
                Daftar orang lain
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <label className="block text-sm font-semibold text-white/70">
                Nama penuh *
                <input className={`${input} mt-1`} value={form.name} onChange={set('name')} autoComplete="name" required />
              </label>
              <label className="block text-sm font-semibold text-white/70">
                Alamat rumah *
                <textarea
                  className={`${input} mt-1`}
                  rows={3}
                  value={form.address}
                  onChange={set('address')}
                  autoComplete="street-address"
                  required
                />
              </label>
              <label className="block text-sm font-semibold text-white/70">
                No. telefon (WhatsApp) *
                <input
                  className={`${input} mt-1`}
                  type="tel"
                  inputMode="tel"
                  placeholder="012-345 6789"
                  value={form.phone}
                  onChange={set('phone')}
                  autoComplete="tel"
                  required
                />
              </label>
              <label className="block text-sm font-semibold text-white/70">
                E-mel <span className="font-normal text-white/50">(jika ada)</span>
                <input className={`${input} mt-1`} type="email" value={form.email} onChange={set('email')} autoComplete="email" />
              </label>
              {/* Perangkap bot: tersembunyi daripada manusia. */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={set('website')}
                className="hidden"
                aria-hidden="true"
              />
              <label className="flex gap-3 items-start text-sm text-white/70">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 w-5 h-5 accent-[#c9a13b] shrink-0"
                  required
                />
                <span>
                  Saya setuju DELTA AQ SAR & Surau Ar-Rawdhah menyimpan maklumat ini dan menghubungi saya melalui WhatsApp
                  atau e-mel untuk pengumuman dan infak. Maklumat tidak akan dikongsi dengan pihak lain. Jika saya ajak orang
                  lain, nama ringkas saya (contoh: Ahmad R.) boleh dipapar di Papan Juara. Saya boleh minta
                  nama saya dibuang bila-bila masa melalui WhatsApp.
                </span>
              </label>
              {error && <p className="rounded-xl bg-red-500/15 border border-red-400/40 text-red-200 p-3 font-semibold">{error}</p>}
              <button
                type="submit"
                disabled={busy}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold hover:bg-[#b58d2c] text-brand-dark font-extrabold px-8 py-4 transition-colors disabled:opacity-60"
              >
                <UserPlus className="w-5 h-5" /> {busy ? 'Menghantar…' : 'Daftar Sekarang'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
