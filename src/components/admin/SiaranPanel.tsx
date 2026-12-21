'use client';

import React, { useEffect, useState } from 'react';
import { ClipboardPaste, ExternalLink, Radio, RefreshCw, Square, Trash2, Video } from 'lucide-react';
import { SURAU_FB_URL, cleanFbUrl, formatSiaranDate, siaranStatus } from '../../siaran';
import type { SiaranData } from '../../server/siaran';
import { btn, input } from './TimetablePanel';

async function send(body: unknown): Promise<SiaranData> {
  const res = await fetch('/api/admin/siaran', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Gagal simpan. Cuba lagi.');
  return data;
}

const STATUS_LABEL = {
  live: { text: 'Sedang Live', cls: 'bg-red-600 text-white' },
  today: { text: 'Rakaman hari ini', cls: 'bg-amber-100 text-amber-900' },
  last: { text: 'Rakaman', cls: 'bg-stone-100 text-stone-700' },
  none: { text: '', cls: '' },
} as const;

/**
 * Siaran kuliah Surau Ar-Rawdhah untuk halaman /surau.
 * Admin tampal pautan video live dari aplikasi Facebook (Kongsi > Salin pautan).
 */
export const SiaranPanel: React.FC<{ initial: SiaranData }> = ({ initial }) => {
  const [data, setData] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [live, setLive] = useState(true);
  const [vertical, setVertical] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);

  const run = async (body: unknown, ok: string) => {
    setBusy(true);
    setNotice(null);
    try {
      const next = await send(body);
      setData(next);
      const warning = (next as SiaranData & { warning?: string }).warning;
      setNotice(warning ? { kind: 'error', text: warning } : { kind: 'ok', text: ok });
      return true;
    } catch (e) {
      setNotice({ kind: 'error', text: (e as Error).message });
      return false;
    } finally {
      setBusy(false);
    }
  };

  const paste = async () => {
    try {
      setUrl((await navigator.clipboard.readText()).trim());
    } catch {
      setNotice({ kind: 'error', text: 'Telefon tidak benarkan tampal automatik. Tekan lama dalam kotak dan pilih Tampal.' });
    }
  };

  const urlOk = Boolean(cleanFbUrl(url));
  const latest = data.items[0];
  const latestStatus = siaranStatus(latest ?? null, now);

  return (
    <div className="space-y-6">
      {!data.fromDb && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-900">
          Pangkalan data belum dihidupkan untuk laman ini, jadi siaran belum boleh disimpan.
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
          <h2 className="text-2xl font-black text-brand">Siaran surau</h2>
          <a href="/surau" target="_blank" className={`${btn} ml-auto bg-stone-100 hover:bg-stone-200 text-stone-700`}>
            <ExternalLink className="w-4 h-4" /> Lihat /surau
          </a>
        </div>
        <p className="mt-1 text-stone-600">
          Bila kuliah mula live di Facebook surau, buka video itu dalam aplikasi Facebook, tekan <b>Kongsi</b> &gt;{' '}
          <b>Salin pautan</b>, kemudian tampal di sini. Halaman <b>/surau</b> terus tunjuk <b>Sedang Live</b>. Lepas kuliah
          tamat, tekan <b>Tamat live</b> dan video itu jadi <b>Rakaman Kuliah Hari Ini</b>.
        </p>
        {data.autoFb && (
          <p className="mt-2 rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-sm text-emerald-900">
            Ambil automatik dari Facebook dihidupkan: siaran live baru muncul sendiri dalam masa 2 minit.
          </p>
        )}

        <form
          className="mt-5 space-y-4 rounded-2xl bg-stone-50 p-4"
          onSubmit={async (e) => {
            e.preventDefault();
            if (await run({ action: 'add', url, title, live, vertical }, live ? 'Disimpan. /surau kini tunjuk Sedang Live.' : 'Rakaman disimpan.')) {
              setUrl('');
              setTitle('');
            }
          }}
        >
          <div>
            <label htmlFor="sr-url" className="block text-sm font-bold text-stone-700 mb-1">
              Pautan video Facebook
            </label>
            <div className="flex gap-2">
              <input
                id="sr-url"
                className={input}
                inputMode="url"
                autoComplete="off"
                placeholder="https://www.facebook.com/SurauArRawdhah/videos/..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
              <button type="button" onClick={paste} className={`${btn} shrink-0 bg-white border border-stone-300 hover:bg-stone-100 text-stone-700`}>
                <ClipboardPaste className="w-4 h-4" /> Tampal
              </button>
            </div>
            {url && !urlOk && <p className="mt-1 text-sm text-red-700">Ini bukan pautan Facebook.</p>}
          </div>
          <div>
            <label htmlFor="sr-title" className="block text-sm font-bold text-stone-700 mb-1">
              Tajuk <span className="font-normal text-stone-500">(pilihan)</span>
            </label>
            <input
              id="sr-title"
              className={input}
              placeholder="cth. Kuliah Subuh: Tafsir Surah Yasin"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <fieldset className="flex flex-wrap gap-2">
            <legend className="sr-only">Jenis siaran</legend>
            <button
              type="button"
              onClick={() => setLive(true)}
              aria-pressed={live}
              className={`${btn} ${live ? 'bg-red-600 text-white' : 'bg-white border border-stone-300 text-stone-700'}`}
            >
              <Radio className="w-4 h-4" /> Sedang live sekarang
            </button>
            <button
              type="button"
              onClick={() => setLive(false)}
              aria-pressed={!live}
              className={`${btn} ${!live ? 'bg-brand text-white' : 'bg-white border border-stone-300 text-stone-700'}`}
            >
              <Video className="w-4 h-4" /> Rakaman (sudah tamat)
            </button>
          </fieldset>
          <label className="flex items-center gap-2 text-sm text-stone-700">
            <input type="checkbox" checked={vertical} onChange={(e) => setVertical(e.target.checked)} className="w-4 h-4" />
            Video tegak (dirakam dengan telefon dipegang tegak)
          </label>
          <button type="submit" disabled={busy || !urlOk || !data.fromDb} className={`${btn} w-full sm:w-auto bg-gold hover:bg-[#b58d2c] text-brand-dark`}>
            Simpan dan papar di /surau
          </button>
        </form>

        {latest && latestStatus === 'live' && (
          <div className="mt-5 rounded-2xl border-2 border-red-200 bg-red-50 p-4 flex flex-wrap items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="font-black text-red-700">Sedang live: {latest.title || 'Kuliah'}</p>
              <p className="text-sm text-red-900/70">Bermula {formatSiaranDate(latest.startedAt)}</p>
            </div>
            <button
              disabled={busy}
              onClick={() => run({ action: 'end', id: latest.id }, 'Live ditamatkan. Video kini Rakaman Kuliah Hari Ini.')}
              className={`${btn} bg-red-600 hover:bg-red-700 text-white`}
            >
              <Square className="w-4 h-4" /> Tamat live
            </button>
          </div>
        )}
      </section>

      <section className="rounded-3xl bg-white border border-stone-200 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-xl font-black text-brand">Siaran lepas</h3>
          {data.autoFb && (
            <button
              disabled={busy}
              onClick={() => run({ action: 'sync' }, 'Sudah semak Facebook.')}
              className={`${btn} ml-auto bg-stone-100 hover:bg-stone-200 text-stone-700`}
            >
              <RefreshCw className="w-4 h-4" /> Semak Facebook sekarang
            </button>
          )}
        </div>
        <p className="mt-1 text-sm text-stone-500">
          Yang paling atas dipaparkan di /surau. Padam jika tersilap tampal. Facebook surau:{' '}
          <a href={SURAU_FB_URL} target="_blank" rel="noopener noreferrer" className="text-brand underline">
            facebook.com/SurauArRawdhah
          </a>
        </p>
        {data.items.length === 0 && <p className="mt-4 text-stone-500">Belum ada siaran.</p>}
        <ul className="mt-4 space-y-3">
          {data.items.map((b, i) => {
            const st = i === 0 ? latestStatus : 'last';
            return (
              <li key={b.id} className="rounded-2xl border border-stone-200 p-4 flex flex-wrap items-start gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-stone-500">
                    {i === 0 && <span className={`mr-2 rounded-full px-2 py-0.5 font-bold ${STATUS_LABEL[st].cls}`}>{STATUS_LABEL[st].text}</span>}
                    {formatSiaranDate(b.startedAt)}
                    {b.auto && ' · automatik'}
                    {b.vertical && ' · tegak'}
                  </p>
                  <p className="font-bold">{b.title || 'Kuliah'}</p>
                  <a href={b.url} target="_blank" rel="noopener noreferrer" className="block text-sm text-brand underline truncate">
                    {b.url}
                  </a>
                </div>
                <div className="flex gap-1 shrink-0">
                  {i === 0 && st !== 'live' && (
                    <button
                      disabled={busy}
                      onClick={() => run({ action: 'relive', id: b.id }, 'Ditanda Sedang Live semula.')}
                      className="p-2 rounded-full hover:bg-red-50 text-red-600"
                      aria-label="Tanda sedang live"
                      title="Tanda sedang live (jika tersilap tekan Tamat)"
                    >
                      <Radio className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    disabled={busy}
                    onClick={() => run({ action: 'vertical', id: b.id, vertical: !b.vertical }, 'Bentuk video ditukar.')}
                    className="px-2 py-1 rounded-full hover:bg-stone-100 text-xs font-bold text-stone-600"
                    title="Tukar video tegak / melintang"
                  >
                    {b.vertical ? 'Jadi melintang' : 'Jadi tegak'}
                  </button>
                  <button
                    disabled={busy}
                    onClick={() => window.confirm('Padam siaran ini?') && run({ action: 'delete', id: b.id }, 'Siaran dipadam.')}
                    className="p-2 rounded-full hover:bg-red-50 text-red-600"
                    aria-label="Padam"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
};
