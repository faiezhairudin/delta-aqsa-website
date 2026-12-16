'use client';

import React, { useRef, useState } from 'react';
import { ArrowDown, ArrowUp, ImagePlus, Save, Trash2 } from 'lucide-react';
import { MAX_PHOTO_BASE64_LENGTH } from '../../galeri';
import type { GaleriData } from '../../server/galeri';
import { btn, input } from './TimetablePanel';

async function send(body: unknown): Promise<GaleriData> {
  const res = await fetch('/api/admin/galeri', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Gagal simpan. Cuba lagi.');
  return data;
}

/** Kecilkan gambar dalam pelayar dan pulangkan base64 JPEG (tanpa awalan data:). */
async function resize(img: HTMLImageElement, maxSide: number, quality: number): Promise<string> {
  const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(img.naturalWidth * scale);
  canvas.height = Math.round(img.naturalHeight * scale);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Pelayar tidak dapat proses gambar.');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', quality).split(',')[1];
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`"${file.name}" bukan gambar yang boleh dibaca (cuba JPG atau PNG).`));
    };
    img.src = url;
  });
}

async function prepare(file: File) {
  const img = await loadImage(file);
  try {
    const thumb = await resize(img, 600, 0.75);
    let image = await resize(img, 1600, 0.82);
    if (image.length + thumb.length > MAX_PHOTO_BASE64_LENGTH) image = await resize(img, 1200, 0.75);
    if (image.length + thumb.length > MAX_PHOTO_BASE64_LENGTH) {
      throw new Error(`"${file.name}" masih terlalu besar selepas dikecilkan.`);
    }
    return { mime: 'image/jpeg', image, thumb };
  } finally {
    URL.revokeObjectURL(img.src);
  }
}

export const GaleriPanel: React.FC<{ initial: GaleriData }> = ({ initial }) => {
  const [data, setData] = useState(initial);
  const [captions, setCaptions] = useState<Record<number, string>>({});
  const [caption, setCaption] = useState('');
  const [parentConsentConfirmed, setParentConsentConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const canUpload = data.fromDb && parentConsentConfirmed && !busy;

  const run = async (fn: () => Promise<GaleriData | void>, done?: string) => {
    setBusy(true);
    setStatus(null);
    try {
      const next = await fn();
      if (next) setData(next);
      if (done) setStatus({ ok: true, text: done });
    } catch (e) {
      setStatus({ ok: false, text: e instanceof Error ? e.message : 'Ralat.' });
    } finally {
      setBusy(false);
    }
  };

  const upload = (files: FileList | null) => {
    const list = Array.from(files ?? []);
    if (!canUpload || list.length === 0) return;
    setParentConsentConfirmed(false);
    if (fileRef.current) fileRef.current.value = '';
    run(async () => {
      let last: GaleriData | undefined;
      for (const [i, file] of list.entries()) {
        setStatus({ ok: true, text: `Memuat naik ${i + 1} daripada ${list.length}...` });
        last = await send({ action: 'add', caption, parentConsentConfirmed, ...(await prepare(file)) });
        setData(last);
      }
      setCaption('');
      return last;
    }, list.length === 1 ? 'Gambar ditambah.' : `${list.length} gambar ditambah.`);
  };

  const move = (index: number, d: number) => {
    const ids = data.photos.map((p) => p.id);
    const j = index + d;
    if (j < 0 || j >= ids.length) return;
    [ids[index], ids[j]] = [ids[j], ids[index]];
    run(() => send({ action: 'order', ids }));
  };

  return (
    <div className="space-y-6">
      {!data.fromDb && (
        <p className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-amber-900">
          Pangkalan data belum dihidupkan, jadi gambar belum boleh dimuat naik dari sini.
        </p>
      )}

      <section className="rounded-3xl bg-white border border-stone-200 p-5 sm:p-6">
        <h2 className="text-xl font-black text-brand">Tambah gambar</h2>
        <p className="mt-1 text-sm text-stone-600">
          Pilih satu atau beberapa gambar dari telefon. Gambar akan dikecilkan secara automatik sebelum dimuat naik.
        </p>
        <label className="mt-4 flex items-start gap-3 text-sm text-stone-700">
          <input
            type="checkbox"
            className="mt-0.5 size-5 shrink-0 accent-[#0b4a33]"
            checked={parentConsentConfirmed}
            disabled={busy || !data.fromDb}
            onChange={(e) => setParentConsentConfirmed(e.target.checked)}
          />
          <span>
            Untuk semua gambar yang dipilih, saya mengesahkan ibu bapa atau penjaga setiap kanak-kanak yang boleh dikenal pasti sudah bersetuju gambar mereka dipaparkan di laman awam.
          </span>
        </label>
        <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] items-end">
          <label className="text-sm font-semibold text-stone-600">
            Kapsyen (pilihan, untuk semua gambar yang dipilih)
            <input
              className={`${input} mt-1`}
              value={caption}
              maxLength={200}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="cth. Kelas Talaqqi bersama Ust Aqram"
            />
          </label>
          <label className={`${btn} bg-brand hover:bg-brand-dark text-white cursor-pointer focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand ${!canUpload ? 'pointer-events-none opacity-50' : ''}`}>
            <ImagePlus className="w-4 h-4" /> Pilih gambar
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              disabled={!canUpload}
              onChange={(e) => upload(e.target.files)}
            />
          </label>
        </div>
        {status && (
          <p role="status" className={`mt-3 text-sm font-semibold ${status.ok ? 'text-brand' : 'text-red-700'}`}>
            {status.text}
          </p>
        )}
      </section>

      <section>
        <h2 className="text-xl font-black text-brand">
          Gambar di laman ({data.photos.length})
        </h2>
        <p className="mt-1 text-sm text-stone-600">Gambar pertama dipaparkan paling besar. Guna anak panah untuk susun.</p>
        {data.photos.length === 0 ? (
          <p className="mt-4 rounded-2xl bg-white border border-dashed border-stone-300 p-8 text-center text-stone-500">
            Belum ada gambar. Bahagian galeri di laman utama akan muncul selepas gambar pertama dimuat naik.
          </p>
        ) : (
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.photos.map((p, i) => {
              const draft = captions[p.id] ?? p.caption;
              return (
                <li key={p.id} className="rounded-2xl bg-white border border-stone-200 overflow-hidden">
                  <img src={p.thumb} alt={p.caption} className="w-full aspect-[4/3] object-cover bg-stone-100" loading="lazy" />
                  <div className="p-3 space-y-2">
                    <input
                      className={input}
                      value={draft}
                      maxLength={200}
                      placeholder="Kapsyen"
                      aria-label="Kapsyen"
                      onChange={(e) => setCaptions({ ...captions, [p.id]: e.target.value })}
                    />
                    <div className="flex flex-wrap gap-2">
                      {draft !== p.caption && (
                        <button
                          className={`${btn} bg-brand hover:bg-brand-dark text-white`}
                          disabled={busy}
                          onClick={() =>
                            run(async () => {
                              const next = await send({ action: 'caption', id: p.id, caption: draft });
                              const { [p.id]: _, ...rest } = captions;
                              setCaptions(rest);
                              return next;
                            }, 'Kapsyen disimpan.')
                          }
                        >
                          <Save className="w-4 h-4" /> Simpan
                        </button>
                      )}
                      <button className={`${btn} bg-stone-100 hover:bg-stone-200`} disabled={busy || i === 0} onClick={() => move(i, -1)} aria-label="Ke depan">
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        className={`${btn} bg-stone-100 hover:bg-stone-200`}
                        disabled={busy || i === data.photos.length - 1}
                        onClick={() => move(i, 1)}
                        aria-label="Ke belakang"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                      <button
                        className={`${btn} ml-auto bg-red-50 hover:bg-red-100 text-red-700`}
                        disabled={busy}
                        onClick={() => {
                          if (window.confirm('Padam gambar ini dari laman?')) run(() => send({ action: 'delete', id: p.id }), 'Gambar dipadam.');
                        }}
                      >
                        <Trash2 className="w-4 h-4" /> Padam
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
};
