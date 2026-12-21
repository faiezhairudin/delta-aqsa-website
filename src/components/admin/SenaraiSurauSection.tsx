'use client';

import React, { useMemo, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { formatPhone } from '../../kariah';
import type { SurauKariahData } from '../../server/surauKariah';
import { input } from './TimetablePanel';

/** Senarai rasmi ahli kariah Surau Ar-Rawdhah (dimasukkan dari senarai surau). Baca sahaja buat masa ini. */
export const SenaraiSurauSection: React.FC<{ data: SurauKariahData }> = ({ data }) => {
  const [q, setQ] = useState('');
  const [onlyCheck, setOnlyCheck] = useState(false);
  const rows = data.rows;
  const toCheck = rows.filter((r) => !r.phone).length;
  const uniquePhones = new Set(rows.map((r) => r.phone).filter(Boolean)).size;

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    const digits = t.replace(/\D/g, '');
    return rows.filter((r) => {
      if (onlyCheck && r.phone) return false;
      if (!t) return true;
      if (r.name.toLowerCase().includes(t)) return true;
      if (!digits) return false;
      return [r.phone, r.phoneAlt, r.phoneRaw.replace(/\D/g, '')].some((p) => {
        if (!p) return false;
        const local = p.startsWith('60') ? p.slice(1) : p;
        return p.includes(digits) || local.includes(digits);
      });
    });
  }, [rows, q, onlyCheck]);

  return (
    <section className="mt-6 rounded-3xl bg-white border border-stone-200 p-5 sm:p-6">
      <h2 className="text-2xl font-black text-brand">Senarai kariah Surau Ar-Rawdhah</h2>
      <p className="mt-1 text-stone-600">Senarai rasmi dari surau (nama & telefon). Berasingan daripada ahli yang daftar sendiri di laman web.</p>

      {!data.fromDb ? (
        <p className="mt-4 text-stone-500">Senarai belum dimuatkan. Pastikan laman sudah diterbitkan semula dengan kemas kini terkini.</p>
      ) : (
        <>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              ['Jumlah nama', rows.length],
              ['Nombor berbeza', uniquePhones],
              ['Perlu semak nombor', toCheck],
            ].map(([label, n]) => (
              <div key={label} className="rounded-2xl bg-cream p-4">
                <p className="text-3xl font-black text-brand">{n}</p>
                <p className="text-sm text-stone-500">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-col sm:flex-row gap-3 sm:items-center">
            <input className={`${input} flex-1`} placeholder="Cari nama atau nombor…" value={q} onChange={(e) => setQ(e.target.value)} />
            <label className="flex items-center gap-2 text-sm font-semibold text-stone-600 shrink-0">
              <input type="checkbox" className="w-4 h-4" checked={onlyCheck} onChange={(e) => setOnlyCheck(e.target.checked)} />
              Perlu semak sahaja
            </label>
          </div>

          <ul className="mt-3 divide-y divide-stone-100">
            {list.map((r) => (
              <li key={r.id} className="py-2.5 flex gap-3 items-baseline">
                <span className="w-9 shrink-0 text-right text-xs font-bold text-stone-400">{r.listNo ?? ''}</span>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-stone-900">{r.name}</p>
                  <p className="text-sm text-stone-600">
                    {r.phone ? (
                      <a href={`https://wa.me/${r.phone}`} target="_blank" rel="noopener noreferrer" className="text-brand font-semibold">
                        {formatPhone(r.phone)}
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-amber-700 font-semibold">
                        <AlertTriangle className="w-4 h-4" /> {r.note || 'Semak nombor telefon'}: "{r.phoneRaw || 'tiada'}"
                      </span>
                    )}
                    {r.phoneAlt && (
                      <>
                        {' · '}
                        <a href={`https://wa.me/${r.phoneAlt}`} target="_blank" rel="noopener noreferrer" className="text-brand font-semibold">
                          {formatPhone(r.phoneAlt)}
                        </a>
                      </>
                    )}
                  </p>
                </div>
              </li>
            ))}
            {list.length === 0 && <li className="py-3 text-stone-500">Tiada padanan.</li>}
          </ul>
        </>
      )}
    </section>
  );
};
