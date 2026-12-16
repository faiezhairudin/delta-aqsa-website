'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, Download, MessageCircle, RefreshCw, Trophy } from 'lucide-react';
import { Member, formatDate, formatPhone, monthStartIso, shareMessage, shareUrl } from '../../kariah';
import type { KariahData } from './KariahPanel';
import { btn } from './TimetablePanel';

type Period = 'bulan' | 'semua';

interface Row {
  member: Member;
  invited: Member[];
}

const congratsText = (m: Member, n: number, rank: number) =>
  `Assalamualaikum ${m.name}. Tahniah! Anda di tempat #${rank} Juara Kongsi DELTA AQ SAR dengan ${n} ahli kariah baru ` +
  'melalui pautan anda. Jazakallahu khairan atas usaha menyebarkan seruan infak.';

const linkText = (m: Member, origin: string) =>
  `Assalamualaikum ${m.name}. Ini pautan kongsi peribadi anda untuk Juara Kongsi DELTA AQ SAR. ` +
  'Kongsi kepada keluarga dan kawan; setiap orang yang daftar ahli kariah melalui pautan ini = 1 markah.\n\n' +
  shareMessage(shareUrl(origin, m.refCode ?? ''));

function downloadCsv(rows: Row[], period: Period) {
  const lines = [
    ['Kedudukan', 'Nama', 'Telefon', 'Ahli baru', 'Buka pautan', 'Dijemput'],
    ...rows.map((r, i) => [
      String(i + 1),
      r.member.name,
      formatPhone(r.member.phone),
      String(r.invited.length),
      String(r.member.refVisits),
      r.invited.map((m) => m.name).join('; '),
    ]),
  ];
  const cell = (v: string) => {
    const s = /^[=+\-@\t\r]/.test(v) ? `'${v}` : v;
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const blob = new Blob(['﻿' + lines.map((r) => r.map(cell).join(',')).join('\r\n')], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `juara-kongsi-${period}-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
}

/** Tab /admin "Juara Kongsi": siapa bawa paling ramai ahli baru, untuk beri hadiah. */
export const JuaraPanel: React.FC<{ initial: KariahData }> = ({ initial }) => {
  const [members, setMembers] = useState(initial.members);
  const [period, setPeriod] = useState<Period>('bulan');
  const [open, setOpen] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [origin, setOrigin] = useState('');
  useEffect(() => setOrigin(window.location.origin), []);

  const reload = async () => {
    setBusy(true);
    try {
      const res = await fetch('/api/admin/kariah');
      if (res.ok) setMembers(((await res.json()) as KariahData).members);
    } finally {
      setBusy(false);
    }
  };

  const rows = useMemo(() => {
    const since = period === 'bulan' ? monthStartIso() : '';
    const byId = new Map(members.map((m) => [m.id, m]));
    const invited = new Map<number, Member[]>();
    for (const m of members) {
      if (m.referredBy == null || !byId.has(m.referredBy) || m.createdAt < since) continue;
      invited.set(m.referredBy, [...(invited.get(m.referredBy) ?? []), m]);
    }
    return [...invited.entries()]
      .map(([id, list]): Row => ({ member: byId.get(id)!, invited: list }))
      .sort((a, b) => b.invited.length - a.invited.length || b.member.refVisits - a.member.refVisits);
  }, [members, period]);

  const totalInvited = rows.reduce((n, r) => n + r.invited.length, 0);
  const totalVisits = members.reduce((n, m) => n + m.refVisits, 0);
  const sharers = members.filter((m) => m.refVisits > 0).length;

  return (
    <section className="rounded-3xl bg-white border border-stone-200 p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-3">
        <Trophy className="w-7 h-7 text-gold" />
        <h2 className="text-2xl font-black text-brand">Juara Kongsi</h2>
        <button onClick={reload} disabled={busy} className={`${btn} ml-auto bg-stone-100 hover:bg-stone-200 text-stone-800`}>
          <RefreshCw className={`w-4 h-4 ${busy ? 'animate-spin' : ''}`} /> Muat semula
        </button>
      </div>
      <p className="mt-1 text-stone-600">
        Setiap ahli dapat pautan sendiri selepas daftar. Markah = bilangan ahli kariah baru yang daftar melalui pautan itu.
        Infak sebenar tidak dapat dijejak (QR/bank), jadi hadiah berdasarkan ajakan.
      </p>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          [totalInvited, period === 'bulan' ? 'Ahli baru melalui pautan (bulan ini)' : 'Ahli baru melalui pautan'],
          [sharers, 'Ahli yang pautannya dibuka'],
          [totalVisits, 'Jumlah buka pautan'],
        ].map(([n, label]) => (
          <div key={label as string} className="rounded-2xl bg-cream p-4">
            <p className="text-3xl font-black text-brand">{n}</p>
            <p className="text-sm text-stone-500">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {(['bulan', 'semua'] as Period[]).map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            aria-pressed={period === p}
            className={`${btn} ${period === p ? 'bg-brand text-white' : 'bg-stone-100 hover:bg-stone-200 text-stone-800'}`}
          >
            {p === 'bulan' ? 'Bulan ini' : 'Semua masa'}
          </button>
        ))}
        <button
          onClick={() => downloadCsv(rows, period)}
          disabled={!rows.length}
          className={`${btn} bg-stone-100 hover:bg-stone-200 text-stone-800`}
        >
          <Download className="w-4 h-4" /> Muat turun CSV
        </button>
      </div>

      {rows.length === 0 ? (
        <p className="mt-6 text-stone-500">
          Belum ada ahli baru melalui pautan kongsi{period === 'bulan' ? ' bulan ini' : ''}. Hantar pengumuman yang ajak ahli kongsi
          pautan masing-masing.
        </p>
      ) : (
        <ol className="mt-4 divide-y divide-stone-100">
          {rows.map((r, i) => (
            <li key={r.member.id} className="py-3">
              <div className="flex gap-3 items-center">
                <span className={`w-9 h-9 shrink-0 rounded-full font-black flex items-center justify-center ${i < 3 ? 'bg-gold text-brand-dark' : 'bg-cream text-brand'}`}>
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-stone-900">{r.member.name}</p>
                  <p className="text-sm text-stone-500">
                    {formatPhone(r.member.phone)} · {r.member.refVisits} buka pautan
                  </p>
                </div>
                <p className="text-right">
                  <span className="text-2xl font-black text-brand">{r.invited.length}</span>
                  <span className="block text-xs text-stone-500">ahli baru</span>
                </p>
              </div>
              <div className="mt-2 ml-12 flex flex-wrap gap-2">
                <a
                  href={`https://wa.me/${r.member.phone}?text=${encodeURIComponent(congratsText(r.member, r.invited.length, i + 1))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${btn} bg-[#25D366] hover:bg-[#1ebe5b] text-white`}
                >
                  <MessageCircle className="w-4 h-4" /> Ucap tahniah
                </a>
                <button
                  onClick={() => setOpen(open === r.member.id ? null : r.member.id)}
                  className={`${btn} bg-stone-100 hover:bg-stone-200 text-stone-800`}
                >
                  <ChevronDown className={`w-4 h-4 transition-transform ${open === r.member.id ? 'rotate-180' : ''}`} /> Siapa dijemput
                </button>
              </div>
              {open === r.member.id && (
                <ul className="mt-2 ml-12 text-sm text-stone-600 space-y-1">
                  {r.invited.map((m) => (
                    <li key={m.id}>
                      {m.name} · {formatPhone(m.phone)} · {formatDate(m.createdAt)}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      )}

      <h3 className="mt-8 text-lg font-black text-brand">Hantar pautan kepada ahli</h3>
      <p className="text-sm text-stone-600">
        Ahli yang daftar sebelum game ini bermula juga ada pautan. Tekan untuk WhatsApp pautan mereka.
      </p>
      <ul className="mt-2 divide-y divide-stone-100 max-h-96 overflow-y-auto">
        {members
          .filter((m) => m.refCode)
          .map((m) => (
            <li key={m.id} className="py-2 flex items-center gap-3">
              <span className="flex-1 min-w-0 truncate">
                <b>{m.name}</b> <span className="text-sm text-stone-400 font-mono">{m.refCode}</span>
              </span>
              <a
                href={`https://wa.me/${m.phone}?text=${encodeURIComponent(linkText(m, origin))}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btn} bg-stone-100 hover:bg-stone-200 text-stone-800 shrink-0`}
              >
                <MessageCircle className="w-4 h-4" /> Hantar pautan
              </a>
            </li>
          ))}
      </ul>
    </section>
  );
};
