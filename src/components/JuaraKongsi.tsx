import React, { useEffect, useState } from 'react';
import { Medal, Trophy, UserPlus } from 'lucide-react';
import type { LeaderRow, MyShareStats } from '../kariah';
import { MY_CODE_EVENT, getMyCode } from '../refTracking';
import { ShareCard } from './ShareCard';

const MEDAL = ['text-gold', 'text-white/30', 'text-amber-700'];

/** Game "Juara Kongsi": ahli kariah kongsi pautan sendiri, siapa bawa paling ramai ahli baru naik papan. */
export const JuaraKongsi: React.FC<{ initial: LeaderRow[] }> = ({ initial }) => {
  const [board, setBoard] = useState(initial);
  const [code, setCode] = useState<string | null>(null);
  const [me, setMe] = useState<MyShareStats | null>(null);

  useEffect(() => {
    const refresh = () => {
      const c = getMyCode();
      setCode(c);
      fetch(`/api/kongsi${c ? `?code=${c}` : ''}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((d: any) => {
          if (!d) return;
          setBoard(d.board ?? []);
          setMe(d.me ?? null);
        })
        .catch(() => {});
    };
    refresh();
    window.addEventListener(MY_CODE_EVENT, refresh);
    return () => window.removeEventListener(MY_CODE_EVENT, refresh);
  }, []);

  return (
    <section id="juara" className="border-t border-white/10 py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-gold">Juara Kongsi</p>
          <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Kongsi. Ajak. Jadi juara.
          </h2>
          <p className="mt-4 text-lg text-white/70">
            Setiap ahli kariah dapat pautan sendiri. Kongsi seruan infak kepada keluarga dan kawan. Siapa yang paling ramai
            bawa ahli kariah baru, naik ke papan juara dan InsyaAllah dapat hadiah daripada pihak surau.
          </p>
          <ol className="mt-6 space-y-3 text-white/80">
            {['Daftar ahli kariah (percuma).', 'Kongsi pautan anda di WhatsApp.', 'Setiap orang yang daftar melalui pautan anda = 1 markah.'].map(
              (t, i) => (
                <li key={t} className="flex gap-3 items-start">
                  <span className="w-8 h-8 shrink-0 rounded-full bg-gold text-brand-dark font-black flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span className="pt-1 font-semibold">{t}</span>
                </li>
              ),
            )}
          </ol>

          <div className="mt-8 rounded-3xl border-2 border-white/15 p-5">
            {code ? (
              <>
                <p className="text-lg font-black text-white">
                  {me ? `Markah ${me.name}` : 'Markah anda'}
                </p>
                <div className="mt-3 grid grid-cols-3 gap-3 text-center">
                  {[
                    [me?.joins ?? 0, 'ahli baru'],
                    [me?.visits ?? 0, 'buka pautan'],
                    [me?.rank ? `#${me.rank}` : '-', 'kedudukan'],
                  ].map(([n, label]) => (
                    <div key={label as string} className="rounded-2xl bg-white/[0.06] p-3">
                      <p className="text-2xl font-black text-gold">{n}</p>
                      <p className="text-xs text-white/60">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <ShareCard code={code} compact />
                </div>
              </>
            ) : (
              <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
                <p className="text-white/70 flex-1">Daftar dulu untuk dapat pautan kongsi anda sendiri.</p>
                <a
                  href="#daftar"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gold hover:bg-[#b58d2c] text-brand-dark font-extrabold px-6 py-3"
                >
                  <UserPlus className="w-5 h-5" /> Daftar & dapat pautan
                </a>
              </div>
            )}
          </div>
        </div>

        <div className="rounded-3xl bg-white/[0.06] backdrop-blur-sm border border-gold/30 text-white p-6 sm:p-8 shadow-2xl">
          <div className="flex items-center gap-3">
            <Trophy className="w-8 h-8 text-gold" />
            <p className="text-2xl font-black">Papan Juara</p>
          </div>
          {board.length === 0 ? (
            <p className="mt-6 text-white/80">
              Belum ada juara. Jadilah orang pertama yang ajak ahli kariah baru melalui pautan anda!
            </p>
          ) : (
            <ol className="mt-6 space-y-2">
              {board.map((r, i) => (
                <li key={i} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3">
                  <span className="w-8 text-center font-black text-lg">
                    {i < 3 ? <Medal className={`w-6 h-6 mx-auto ${MEDAL[i]}`} /> : i + 1}
                  </span>
                  <span className="flex-1 font-bold">{r.name}</span>
                  <span className="text-right">
                    <span className="text-2xl font-black text-gold">{r.joins}</span>
                    <span className="text-xs text-white/70 ml-1">ahli baru</span>
                  </span>
                </li>
              ))}
            </ol>
          )}
          <p className="mt-6 text-xs text-white/60">
            Nama dipapar ringkas (nama pertama + huruf awal) sahaja. Hadiah ditentukan oleh pihak surau.
          </p>
        </div>
      </div>
    </section>
  );
};
