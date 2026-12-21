'use client';

import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Eye, EyeOff, Pencil, Plus, Save, Trash2, X } from 'lucide-react';
import { OpenClass, lines } from '../../kelasDibuka';
import type { KelasDibukaData } from '../../server/kelasDibuka';
import { btn, input } from './TimetablePanel';

async function send(body: unknown): Promise<KelasDibukaData> {
  const res = await fetch('/api/admin/kelas-dibuka', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Gagal simpan. Cuba lagi.');
  return data;
}

type Draft = Pick<OpenClass, 'title' | 'details' | 'slots' | 'note'>;
const EMPTY: Draft = { title: '', details: '', slots: '', note: 'Pengajian PERCUMA' };

const label = 'block text-sm font-bold text-stone-700 mb-1';
const hint = 'block text-xs font-normal text-stone-500';

const KelasForm: React.FC<{
  initial: Draft;
  busy: boolean;
  onSubmit: (d: Draft) => void;
  onCancel: () => void;
}> = ({ initial, busy, onSubmit, onCancel }) => {
  const [d, setD] = useState(initial);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(d);
      }}
      className="space-y-4"
    >
      <div>
        <label className={label} htmlFor="kd-title">Nama kelas</label>
        <input id="kd-title" className={input} placeholder="cth. Hafazan Al-Quran" value={d.title} onChange={(e) => setD({ ...d, title: e.target.value })} />
      </div>
      <div>
        <label className={label} htmlFor="kd-slots">
          Slot yang masih kosong
          <span className={hint}>Satu baris satu slot. Setiap slot dapat butang Daftar (WhatsApp) sendiri.</span>
        </label>
        <textarea
          id="kd-slots"
          className={input}
          rows={4}
          placeholder={'Ahad 9.00 - 11.00 pagi · Kumpulan lelaki\nIsnin 8.00 - 10.00 malam · Wanita & kanak-kanak'}
          value={d.slots}
          onChange={(e) => setD({ ...d, slots: e.target.value })}
        />
      </div>
      <div>
        <label className={label} htmlFor="kd-details">
          Maklumat pengajian <span className="font-normal text-stone-500">(pilihan)</span>
          <span className={hint}>Satu baris satu perkara.</span>
        </label>
        <textarea
          id="kd-details"
          className={input}
          rows={4}
          placeholder={'Dibimbing oleh guru berpengalaman\nSeminggu sekali'}
          value={d.details}
          onChange={(e) => setD({ ...d, details: e.target.value })}
        />
      </div>
      <div>
        <label className={label} htmlFor="kd-note">
          Label kecil <span className="font-normal text-stone-500">(pilihan)</span>
        </label>
        <input id="kd-note" className={input} placeholder="cth. Pengajian PERCUMA" value={d.note} onChange={(e) => setD({ ...d, note: e.target.value })} />
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={busy || !d.title.trim() || !d.slots.trim()} className={`${btn} bg-brand hover:bg-brand-dark text-white`}>
          <Save className="w-4 h-4" /> Simpan
        </button>
        <button type="button" onClick={onCancel} className={`${btn} bg-stone-100 hover:bg-stone-200 text-stone-700`}>
          <X className="w-4 h-4" /> Batal
        </button>
      </div>
    </form>
  );
};

export const KelasDibukaPanel: React.FC<{ initial: KelasDibukaData }> = ({ initial }) => {
  const [data, setData] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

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

  const move = (index: number, dir: -1 | 1) => {
    const ids = data.items.map((c) => c.id);
    const j = index + dir;
    if (j < 0 || j >= ids.length) return;
    [ids[index], ids[j]] = [ids[j], ids[index]];
    run({ action: 'order', ids }, 'Susunan disimpan.');
  };

  return (
    <div className="space-y-6">
      {!data.fromDb && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-900">
          Pangkalan data belum dihidupkan untuk laman ini, jadi kelas dibuka belum boleh disimpan.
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

      <section className="rounded-3xl bg-white border border-stone-200 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-2xl font-black text-brand">Kelas dibuka</h2>
          <button
            onClick={() => {
              setAdding(true);
              setEditingId(null);
            }}
            disabled={!data.fromDb}
            className={`${btn} ml-auto bg-gold hover:bg-[#b58d2c] text-brand-dark`}
          >
            <Plus className="w-4 h-4" /> Kelas dibuka baru
          </button>
        </div>
        <p className="mt-1 text-stone-600">
          Kelas yang masih ada tempat kosong dipaparkan di laman utama dengan butang <b>Daftar</b> ke WhatsApp admin. Bila
          kelas sudah penuh, tekan ikon mata untuk sembunyikan, atau padam terus.
        </p>

        {adding && (
          <div className="mt-4 rounded-2xl bg-stone-50 p-4">
            <KelasForm
              initial={EMPTY}
              busy={busy}
              onCancel={() => setAdding(false)}
              onSubmit={async (d) => {
                if (await run({ action: 'add', item: d }, 'Kelas dibuka disimpan dan dipaparkan.')) setAdding(false);
              }}
            />
          </div>
        )}

        {data.items.length === 0 && !adding && <p className="mt-6 text-stone-500">Tiada kelas dibuka buat masa ini.</p>}

        <ul className="mt-4 space-y-3">
          {data.items.map((c, i) => (
            <li key={c.id} className="rounded-2xl border border-stone-200 p-4">
              {editingId === c.id ? (
                <KelasForm
                  initial={c}
                  busy={busy}
                  onCancel={() => setEditingId(null)}
                  onSubmit={async (d) => {
                    if (await run({ action: 'update', id: c.id, item: d }, 'Kelas dikemas kini.')) setEditingId(null);
                  }}
                />
              ) : (
                <div className="flex flex-wrap items-start gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-stone-400">
                      {c.published ? <span className="text-emerald-700 font-semibold">Dipaparkan</span> : 'Disembunyikan (penuh)'}
                      {c.note && ` · ${c.note}`}
                    </p>
                    <p className="font-black text-lg">{c.title}</p>
                    <ul className="mt-1 text-stone-600 list-disc pl-5">
                      {lines(c.slots).map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button disabled={busy || i === 0} onClick={() => move(i, -1)} className="p-2 rounded-full hover:bg-stone-100 disabled:opacity-30" aria-label="Naik">
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      disabled={busy || i === data.items.length - 1}
                      onClick={() => move(i, 1)}
                      className="p-2 rounded-full hover:bg-stone-100 disabled:opacity-30"
                      aria-label="Turun"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    <button
                      disabled={busy}
                      onClick={() =>
                        run(
                          { action: 'toggle', id: c.id, published: !c.published },
                          c.published ? `${c.title} disembunyikan.` : `${c.title} dipaparkan semula.`,
                        )
                      }
                      className="p-2 rounded-full hover:bg-stone-100"
                      aria-label={c.published ? 'Sembunyikan' : 'Paparkan'}
                      title={c.published ? 'Sembunyikan (kelas penuh)' : 'Papar di laman'}
                    >
                      {c.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => {
                        setEditingId(c.id);
                        setAdding(false);
                      }}
                      className="p-2 rounded-full hover:bg-stone-100"
                      aria-label="Ubah"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      disabled={busy}
                      onClick={() => window.confirm(`Padam "${c.title}"?`) && run({ action: 'delete', id: c.id }, 'Kelas dipadam.')}
                      className="p-2 rounded-full hover:bg-red-50 text-red-600"
                      aria-label="Padam"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
