'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Download, Eye, EyeOff, Mail, Megaphone, Pencil, Plus, Save, Send, Trash2, X } from 'lucide-react';
import { Announcement, Member, formatDate, formatPhone } from '../../kariah';
import { btn, input } from './TimetablePanel';

export interface KariahData {
  members: Member[];
  announcements: Announcement[];
  fromDb: boolean;
}

type Notice = { kind: 'ok' | 'error'; text: string } | null;

async function send(body: unknown): Promise<KariahData> {
  const res = await fetch('/api/admin/kariah', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Gagal simpan. Cuba lagi.');
  return data;
}

const TEMPLATE = {
  title: 'Infak Bulanan Ramadan',
  body:
    'Assalamualaikum ahli kariah Surau Ar-Rawdhah.\n\n' +
    'Kelas Al-Quran DELTA AQ SAR perlukan RM10,000 sebulan untuk gaji guru dan bil surau. ' +
    'Moga infak anda bulan ini menjadi saham akhirat yang berterusan.\n\n' +
    'Imbas DuitNow QR SURAU AR-RAWDHAH di laman web kami. Jazakumullahu khairan.',
};

const siteUrl = () => (typeof window === 'undefined' ? '' : window.location.origin);

const blastText = (a: Announcement) => `*${a.title}*\n\n${a.body}\n\nInfak & maklumat lanjut: ${siteUrl()}/#pengumuman`;

const waLink = (phone: string, text: string) => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

function csvCell(raw: string) {
  // Isian dari borang awam: jangan biar Excel baca sebagai formula.
  const v = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return /[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
}

function downloadCsv(members: Member[]) {
  const rows = [
    ['Nama', 'Alamat', 'Telefon', 'E-mel', 'Tarikh daftar'],
    ...members.map((m) => [m.name, m.address, formatPhone(m.phone), m.email ?? '', formatDate(m.createdAt)]),
  ];
  // BOM supaya Excel baca huruf dengan betul.
  const blob = new Blob(['﻿' + rows.map((r) => r.map(csvCell).join(',')).join('\r\n')], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `ahli-kariah-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
}

const CopyButton: React.FC<{ text: string; label: string; disabled?: boolean }> = ({ text, label, disabled }) => {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        } catch {
          window.prompt('Salin teks ini:', text);
        }
      }}
      className={`${btn} bg-stone-100 hover:bg-stone-200 text-stone-800`}
    >
      {done ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {done ? 'Disalin' : label}
    </button>
  );
};

// ---------------------------------------------------------------- Ahli

const MembersSection: React.FC<{ data: KariahData; busy: boolean; run: (b: unknown, ok: string) => Promise<boolean> }> = ({
  data,
  busy,
  run,
}) => {
  const [q, setQ] = useState('');
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return data.members;
    return data.members.filter((m) =>
      [m.name, m.address, m.phone, formatPhone(m.phone), m.email ?? ''].some((v) => v.toLowerCase().includes(t)),
    );
  }, [data.members, q]);
  const emails = data.members.map((m) => m.email).filter(Boolean) as string[];
  const names = useMemo(() => new Map(data.members.map((m) => [m.id, m.name])), [data.members]);
  const thisMonth = new Date().toISOString().slice(0, 7);

  return (
    <section className="rounded-3xl bg-white border border-stone-200 p-5 sm:p-6">
      <h2 className="text-2xl font-black text-brand">Ahli kariah</h2>
      <p className="mt-1 text-stone-600">Orang yang daftar melalui borang "Daftar Ahli Kariah" di laman utama.</p>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          ['Jumlah ahli', data.members.length],
          ['Ada e-mel', emails.length],
          ['Daftar bulan ini', data.members.filter((m) => m.createdAt.startsWith(thisMonth)).length],
        ].map(([label, n]) => (
          <div key={label} className="rounded-2xl bg-cream p-4">
            <p className="text-3xl font-black text-brand">{n}</p>
            <p className="text-sm text-stone-500">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => downloadCsv(data.members)}
          disabled={!data.members.length}
          className={`${btn} bg-brand hover:bg-brand-dark text-white`}
        >
          <Download className="w-4 h-4" /> Muat turun (Excel/CSV)
        </button>
        <CopyButton
          label="Salin semua nombor"
          text={data.members.map((m) => `+${m.phone}`).join('\n')}
          disabled={!data.members.length}
        />
        <CopyButton label="Salin semua e-mel" text={emails.join(', ')} disabled={!emails.length} />
      </div>

      <input
        className={`${input} mt-4`}
        placeholder="Cari nama, nombor, alamat…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />

      {data.members.length === 0 ? (
        <p className="mt-6 text-stone-500">Belum ada ahli berdaftar. Kongsi pautan laman dengan #daftar kepada kariah.</p>
      ) : (
        <ul className="mt-3 divide-y divide-stone-100">
          {list.map((m) => (
            <li key={m.id} className="py-3 flex gap-3 items-start">
              <div className="min-w-0 flex-1">
                <p className="font-bold text-stone-900">{m.name}</p>
                <p className="text-sm text-stone-600">
                  <a href={`https://wa.me/${m.phone}`} target="_blank" rel="noopener noreferrer" className="text-brand font-semibold">
                    {formatPhone(m.phone)}
                  </a>
                  {m.email && (
                    <>
                      {' · '}
                      <a href={`mailto:${m.email}`} className="hover:underline">
                        {m.email}
                      </a>
                    </>
                  )}
                </p>
                <p className="text-sm text-stone-500 whitespace-pre-line">{m.address}</p>
                <p className="text-xs text-stone-400 mt-0.5">
                  Daftar {formatDate(m.createdAt)}
                  {m.referredBy != null && names.has(m.referredBy) && <> · dijemput oleh {names.get(m.referredBy)}</>}
                </p>
              </div>
              <button
                disabled={busy}
                onClick={() => {
                  if (window.confirm(`Buang ${m.name} dari senarai ahli kariah?`)) run({ action: 'deleteMember', id: m.id }, 'Ahli dibuang.');
                }}
                className="p-2 rounded-full hover:bg-red-50 text-red-600 shrink-0"
                aria-label={`Buang ${m.name}`}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </li>
          ))}
          {list.length === 0 && <li className="py-3 text-stone-500">Tiada padanan.</li>}
        </ul>
      )}
    </section>
  );
};

// ---------------------------------------------------------------- Pengumuman

type Draft = { title: string; body: string; published: boolean };

const AnnouncementForm: React.FC<{
  initial: Draft;
  busy: boolean;
  submitLabel: string;
  onSubmit: (d: Draft) => void;
  onCancel?: () => void;
  showTemplate?: boolean;
}> = ({ initial, busy, submitLabel, onSubmit, onCancel, showTemplate }) => {
  const [d, setD] = useState(initial);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(d);
      }}
      className="space-y-3"
    >
      <input className={input} placeholder="Tajuk, cth. Infak Bulanan Ramadan" value={d.title} onChange={(e) => setD({ ...d, title: e.target.value })} />
      <textarea
        className={input}
        rows={6}
        placeholder="Mesej kepada ahli kariah"
        value={d.body}
        onChange={(e) => setD({ ...d, body: e.target.value })}
      />
      <label className="flex items-center gap-2 text-sm font-semibold text-stone-600">
        <input type="checkbox" className="w-4 h-4" checked={d.published} onChange={(e) => setD({ ...d, published: e.target.checked })} />
        Papar di laman utama
      </label>
      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={busy || !d.title.trim() || !d.body.trim()} className={`${btn} bg-brand hover:bg-brand-dark text-white`}>
          <Save className="w-4 h-4" /> {submitLabel}
        </button>
        {showTemplate && (
          <button type="button" onClick={() => setD({ ...d, ...TEMPLATE })} className={`${btn} bg-gold-light hover:bg-gold/40 text-brand-dark`}>
            Guna templat infak
          </button>
        )}
        {onCancel && (
          <button type="button" onClick={onCancel} className={`${btn} bg-stone-100 hover:bg-stone-200 text-stone-700`}>
            <X className="w-4 h-4" /> Batal
          </button>
        )}
      </div>
    </form>
  );
};

/** Tanda ahli yang sudah dihantar, disimpan dalam pelayar ini sahaja. */
function useSent(key: string) {
  const [sent, setSent] = useState<number[]>([]);
  useEffect(() => {
    try {
      setSent(JSON.parse(localStorage.getItem(key) ?? '[]'));
    } catch {
      setSent([]);
    }
  }, [key]);
  const mark = (id: number) =>
    setSent((prev) => {
      const next = prev.includes(id) ? prev : [...prev, id];
      localStorage.setItem(key, JSON.stringify(next));
      return next;
    });
  const reset = () => {
    localStorage.removeItem(key);
    setSent([]);
  };
  return { sent, mark, reset };
}

const BlastPanel: React.FC<{ announcement: Announcement; members: Member[]; onClose: () => void }> = ({
  announcement,
  members,
  onClose,
}) => {
  const text = blastText(announcement);
  const { sent, mark, reset } = useSent(`blast-${announcement.id}`);
  const next = members.find((m) => !sent.includes(m.id));
  const emails = members.map((m) => m.email).filter(Boolean) as string[];
  const gmail =
    'https://mail.google.com/mail/?view=cm&fs=1' +
    `&su=${encodeURIComponent(announcement.title)}&body=${encodeURIComponent(text.replace(/\*/g, ''))}` +
    (emails.join(',').length < 1500 ? `&bcc=${encodeURIComponent(emails.join(','))}` : '');

  const openNext = () => {
    if (!next) return;
    window.open(waLink(next.phone, text), '_blank', 'noopener');
    mark(next.id);
  };

  return (
    <div className="mt-4 rounded-2xl border-2 border-gold bg-gold-light/30 p-4 sm:p-5 space-y-5">
      <div className="flex items-start gap-3">
        <p className="font-black text-lg text-brand-dark">Blast: {announcement.title}</p>
        <button onClick={onClose} className="ml-auto p-2 rounded-full hover:bg-white" aria-label="Tutup">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="rounded-xl bg-white border border-stone-200 p-3 text-sm whitespace-pre-line text-stone-700">{text}</div>

      {/* WhatsApp */}
      <div>
        <p className="font-bold">WhatsApp (percuma, satu-satu)</p>
        <p className="text-sm text-stone-600">
          Tekan "Hantar seterusnya". WhatsApp akan buka dengan mesej siap ditaip, anda cuma tekan Send, kemudian kembali ke
          sini. {sent.length} / {members.length} dihantar.
        </p>
        <div className="mt-2 h-2 rounded-full bg-white overflow-hidden">
          <div className="h-full bg-[#25D366]" style={{ width: `${members.length ? (sent.length / members.length) * 100 : 0}%` }} />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button onClick={openNext} disabled={!next} className={`${btn} bg-[#25D366] hover:bg-[#1fb757] text-white`}>
            <Send className="w-4 h-4" /> {next ? `Hantar seterusnya: ${next.name}` : 'Semua sudah dihantar'}
          </button>
          <CopyButton label="Salin mesej" text={text} />
          {sent.length > 0 && (
            <button onClick={() => window.confirm('Mula semula senarai dihantar?') && reset()} className={`${btn} bg-white hover:bg-stone-100 text-stone-700`}>
              Mula semula
            </button>
          )}
        </div>
        <details className="mt-3">
          <summary className="cursor-pointer text-sm font-semibold text-brand">Senarai penuh ({members.length})</summary>
          <ul className="mt-2 divide-y divide-stone-200 bg-white rounded-xl border border-stone-200">
            {members.map((m) => (
              <li key={m.id} className="flex items-center gap-2 px-3 py-2 text-sm">
                <span className="flex-1 min-w-0 truncate">
                  {m.name} <span className="text-stone-400">{formatPhone(m.phone)}</span>
                </span>
                <a
                  href={waLink(m.phone, text)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => mark(m.id)}
                  className={`rounded-full px-3 py-1 font-bold ${
                    sent.includes(m.id) ? 'bg-stone-100 text-stone-500' : 'bg-[#25D366] text-white'
                  }`}
                >
                  {sent.includes(m.id) ? '✓ Dihantar' : 'Hantar'}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>

      {/* E-mel */}
      <div>
        <p className="font-bold">E-mel (percuma, sekali hantar)</p>
        <p className="text-sm text-stone-600">
          {emails.length} ahli ada e-mel. Buka Gmail, letak semua alamat dalam <b>BCC</b> supaya ahli tidak nampak e-mel
          orang lain. Gmail biasa boleh hantar hingga 500 penerima sehari.
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          <a href={gmail} target="_blank" rel="noopener noreferrer" className={`${btn} bg-brand hover:bg-brand-dark text-white`}>
            <Mail className="w-4 h-4" /> Buka Gmail
          </a>
          <CopyButton label="Salin e-mel untuk BCC" text={emails.join(', ')} disabled={!emails.length} />
        </div>
      </div>
    </div>
  );
};

const AnnouncementsSection: React.FC<{
  data: KariahData;
  busy: boolean;
  run: (b: unknown, ok: string) => Promise<boolean>;
}> = ({ data, busy, run }) => {
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [blastId, setBlastId] = useState<number | null>(null);

  return (
    <section className="rounded-3xl bg-white border border-stone-200 p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-2xl font-black text-brand">Pengumuman & blast bulanan</h2>
        <button
          onClick={() => setAdding(true)}
          disabled={!data.fromDb}
          className={`${btn} ml-auto bg-gold hover:bg-[#b58d2c] text-brand-dark`}
        >
          <Plus className="w-4 h-4" /> Pengumuman baru
        </button>
      </div>
      <p className="mt-1 text-stone-600">
        Pengumuman dipaparkan di atas laman utama. Tekan <b>Blast</b> untuk hantar kepada semua ahli melalui WhatsApp atau
        e-mel, tanpa bayaran.
      </p>

      {adding && (
        <div className="mt-4 rounded-2xl bg-stone-50 p-4">
          <AnnouncementForm
            initial={{ title: '', body: '', published: true }}
            busy={busy}
            submitLabel="Simpan"
            showTemplate
            onCancel={() => setAdding(false)}
            onSubmit={async (d) => {
              if (await run({ action: 'addAnnouncement', announcement: d }, 'Pengumuman disimpan.')) setAdding(false);
            }}
          />
        </div>
      )}

      {data.announcements.length === 0 && !adding && <p className="mt-6 text-stone-500">Belum ada pengumuman.</p>}

      <ul className="mt-4 space-y-3">
        {data.announcements.map((a) => (
          <li key={a.id} className="rounded-2xl border border-stone-200 p-4">
            {editingId === a.id ? (
              <AnnouncementForm
                initial={{ title: a.title, body: a.body, published: a.published }}
                busy={busy}
                submitLabel="Simpan"
                onCancel={() => setEditingId(null)}
                onSubmit={async (d) => {
                  if (await run({ action: 'updateAnnouncement', id: a.id, announcement: d }, 'Pengumuman dikemas kini.'))
                    setEditingId(null);
                }}
              />
            ) : (
              <>
                <div className="flex flex-wrap items-start gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-stone-400">
                      {formatDate(a.createdAt)} ·{' '}
                      {a.published ? <span className="text-emerald-700 font-semibold">Dipaparkan</span> : 'Disembunyikan'}
                    </p>
                    <p className="font-black text-lg">{a.title}</p>
                    <p className="text-stone-600 whitespace-pre-line line-clamp-3">{a.body}</p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button
                      onClick={() => setBlastId(blastId === a.id ? null : a.id)}
                      className={`${btn} bg-[#25D366] hover:bg-[#1fb757] text-white`}
                    >
                      <Megaphone className="w-4 h-4" /> Blast
                    </button>
                    <button
                      disabled={busy}
                      onClick={() =>
                        run(
                          { action: 'updateAnnouncement', id: a.id, announcement: { ...a, published: !a.published } },
                          a.published ? 'Pengumuman disembunyikan.' : 'Pengumuman dipaparkan.',
                        )
                      }
                      className="p-2 rounded-full hover:bg-stone-100"
                      aria-label={a.published ? 'Sembunyikan' : 'Paparkan'}
                      title={a.published ? 'Sembunyikan dari laman' : 'Papar di laman'}
                    >
                      {a.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    <button onClick={() => setEditingId(a.id)} className="p-2 rounded-full hover:bg-stone-100" aria-label="Ubah">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      disabled={busy}
                      onClick={() => window.confirm(`Padam "${a.title}"?`) && run({ action: 'deleteAnnouncement', id: a.id }, 'Pengumuman dipadam.')}
                      className="p-2 rounded-full hover:bg-red-50 text-red-600"
                      aria-label="Padam"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                {blastId === a.id && <BlastPanel announcement={a} members={data.members} onClose={() => setBlastId(null)} />}
              </>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
};

// ---------------------------------------------------------------- Panel

export const KariahPanel: React.FC<{ initial: KariahData; view: 'ahli' | 'pengumuman' }> = ({ initial, view }) => {
  const [data, setData] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  const run = async (body: unknown, ok: string) => {
    setBusy(true);
    setNotice(null);
    try {
      setData(await send(body));
      setNotice({ kind: 'ok', text: ok });
      return true;
    } catch (e) {
      setNotice({ kind: 'error', text: (e as Error).message });
      return false;
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      {!data.fromDb && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-900">
          Pangkalan data belum dihidupkan untuk laman ini, jadi ahli dan pengumuman belum boleh disimpan.
        </div>
      )}
      {notice && (
        <div
          role="status"
          className={`rounded-2xl p-4 font-semibold ${
            notice.kind === 'ok' ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-red-50 text-red-800 border border-red-200'
          }`}
        >
          {notice.text}
        </div>
      )}
      {view === 'ahli' ? (
        <MembersSection data={data} busy={busy} run={run} />
      ) : (
        <AnnouncementsSection data={data} busy={busy} run={run} />
      )}
    </div>
  );
};
