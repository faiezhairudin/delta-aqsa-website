'use client';

import React, { useMemo, useState } from 'react';
import { ExternalLink, LogOut, Pencil, Plus, Save, Trash2, X } from 'lucide-react';
import {
  ClassItem,
  DAYS,
  Day,
  SUBJECT_COLORS,
  Subject,
  colorClass,
  formatRange,
} from '../../data';

interface Data {
  subjects: Subject[];
  classes: ClassItem[];
  fromDb: boolean;
}

type Draft = { subject: string; teacher: string; day: Day; start: string; end: string };

const input =
  'w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-base focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20';
const btn = 'inline-flex items-center justify-center gap-1.5 rounded-full font-bold px-4 py-2.5 text-sm transition-colors disabled:opacity-50';

async function send(body: unknown): Promise<Data> {
  const res = await fetch('/api/admin', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data: any = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Gagal simpan. Cuba lagi.');
  return data;
}

const ClassForm: React.FC<{
  subjects: Subject[];
  initial: Draft;
  busy: boolean;
  submitLabel: string;
  onSubmit: (d: Draft) => void;
  onCancel?: () => void;
}> = ({ subjects, initial, busy, submitLabel, onSubmit, onCancel }) => {
  const [d, setD] = useState<Draft>(initial);
  const set = (k: keyof Draft) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setD({ ...d, [k]: e.target.value });
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(d);
      }}
      className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6 items-end"
    >
      <label className="lg:col-span-2 text-sm font-semibold text-stone-600">
        Kelas
        <select className={`${input} mt-1`} value={d.subject} onChange={set('subject')} required>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </label>
      <label className="text-sm font-semibold text-stone-600">
        Guru
        <input className={`${input} mt-1`} value={d.teacher} onChange={set('teacher')} placeholder="cth. Ust Aqram" required />
      </label>
      <label className="text-sm font-semibold text-stone-600">
        Hari
        <select className={`${input} mt-1`} value={d.day} onChange={set('day')}>
          {DAYS.map((day) => (
            <option key={day}>{day}</option>
          ))}
        </select>
      </label>
      <div className="grid grid-cols-2 gap-2 lg:col-span-2">
        <label className="text-sm font-semibold text-stone-600">
          Mula
          <input type="time" className={`${input} mt-1`} value={d.start} onChange={set('start')} required />
        </label>
        <label className="text-sm font-semibold text-stone-600">
          Tamat
          <input type="time" className={`${input} mt-1`} value={d.end} onChange={set('end')} required />
        </label>
      </div>
      <div className="flex gap-2 sm:col-span-2 lg:col-span-6">
        <button type="submit" disabled={busy} className={`${btn} bg-brand hover:bg-brand-dark text-white`}>
          <Save className="w-4 h-4" /> {submitLabel}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className={`${btn} bg-stone-100 hover:bg-stone-200 text-stone-700`}>
            <X className="w-4 h-4" /> Batal
          </button>
        )}
      </div>
    </form>
  );
};

const SubjectRow: React.FC<{
  subject: Subject;
  count: number;
  busy: boolean;
  onSave: (s: { name: string; color: string }) => void;
  onDelete: () => void;
}> = ({ subject, count, busy, onSave, onDelete }) => {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(subject.name);
  const [color, setColor] = useState(subject.color);

  if (!editing) {
    return (
      <li className="flex items-center gap-3 py-3">
        <span className={`rounded-full border px-3 py-1 text-sm font-bold ${colorClass(subject.color)}`}>{subject.name}</span>
        <span className="text-sm text-stone-500">{count} kelas</span>
        <span className="ml-auto flex gap-1">
          <button onClick={() => setEditing(true)} className="p-2 rounded-full hover:bg-stone-100" aria-label={`Ubah ${subject.name}`}>
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={onDelete}
            disabled={busy}
            className="p-2 rounded-full hover:bg-red-50 text-red-600"
            aria-label={`Padam ${subject.name}`}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </span>
      </li>
    );
  }
  return (
    <li className="py-3">
      <SubjectFields name={name} color={color} setName={setName} setColor={setColor} />
      <div className="mt-2 flex gap-2">
        <button
          disabled={busy}
          onClick={() => {
            onSave({ name, color });
            setEditing(false);
          }}
          className={`${btn} bg-brand hover:bg-brand-dark text-white`}
        >
          <Save className="w-4 h-4" /> Simpan
        </button>
        <button onClick={() => setEditing(false)} className={`${btn} bg-stone-100 hover:bg-stone-200 text-stone-700`}>
          <X className="w-4 h-4" /> Batal
        </button>
      </div>
    </li>
  );
};

const SubjectFields: React.FC<{
  name: string;
  color: string;
  setName: (v: string) => void;
  setColor: (v: string) => void;
}> = ({ name, color, setName, setColor }) => (
  <div className="grid sm:grid-cols-[1fr_auto] gap-2">
    <input className={input} value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama kelas / aktiviti" />
    <div className="flex flex-wrap gap-1.5 items-center">
      {Object.entries(SUBJECT_COLORS).map(([key, c]) => (
        <button
          type="button"
          key={key}
          title={c.label}
          aria-label={c.label}
          aria-pressed={color === key}
          onClick={() => setColor(key)}
          className={`w-8 h-8 rounded-full border-2 ${c.className} ${color === key ? 'ring-2 ring-brand ring-offset-2' : ''}`}
        />
      ))}
    </div>
  </div>
);

export const AdminDashboard: React.FC<{ initial: Data; userName: string }> = ({ initial, userName }) => {
  const [data, setData] = useState<Data>(initial);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [adding, setAdding] = useState(false);
  const [dayFilter, setDayFilter] = useState<Day | 'Semua'>('Semua');
  const [newSubject, setNewSubject] = useState({ name: '', color: 'emerald' });

  const subjectMap = useMemo(() => Object.fromEntries(data.subjects.map((s) => [s.id, s])), [data.subjects]);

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

  const days = dayFilter === 'Semua' ? DAYS : [dayFilter];
  const defaultDay = dayFilter === 'Semua' ? 'Isnin' : dayFilter;
  const blank: Draft = {
    subject: data.subjects[0]?.id ?? '',
    teacher: '',
    day: defaultDay,
    start: '20:00',
    end: defaultDay === 'Selasa' ? '22:30' : '22:00',
  };

  return (
    <div className="min-h-screen bg-cream text-stone-900">
      <header className="bg-brand text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center gap-3">
          <img src="/delta-aq-sar-logo.jpeg" alt="" className="w-10 h-10 rounded-full bg-white object-contain" />
          <div>
            <p className="font-black text-lg leading-tight">Dashboard Admin</p>
            <p className="text-sm text-white/70">Salam, {userName}</p>
          </div>
          <div className="ml-auto flex gap-2">
            <a href="/#jadual" target="_blank" className={`${btn} bg-white/10 hover:bg-white/20`}>
              <ExternalLink className="w-4 h-4" /> Lihat laman
            </a>
            <a href="/signout-with-chatgpt?return_to=%2Fadmin" target="_top" className={`${btn} bg-white/10 hover:bg-white/20`}>
              <LogOut className="w-4 h-4" /> Keluar
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {!data.fromDb && (
          <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-900">
            Pangkalan data belum dihidupkan untuk laman ini, jadi perubahan belum boleh disimpan. Jadual di bawah ialah
            salinan asal.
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

        <div className="grid grid-cols-3 gap-3">
          {[
            ['Kelas seminggu', data.classes.length],
            ['Jenis kelas', data.subjects.length],
            ['Guru', new Set(data.classes.map((c) => c.teacher)).size],
          ].map(([label, n]) => (
            <div key={label} className="rounded-2xl bg-white border border-stone-200 p-4">
              <p className="text-3xl font-black text-brand">{n}</p>
              <p className="text-sm text-stone-500">{label}</p>
            </div>
          ))}
        </div>

        {/* Jadual */}
        <section className="rounded-3xl bg-white border border-stone-200 p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-2xl font-black text-brand">Jadual kelas</h2>
            <button
              onClick={() => {
                setAdding(true);
                setEditingId(null);
              }}
              disabled={!data.fromDb || data.subjects.length === 0}
              className={`${btn} ml-auto bg-gold hover:bg-[#b58d2c] text-brand-dark`}
            >
              <Plus className="w-4 h-4" /> Tambah kelas
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {(['Semua', ...DAYS] as const).map((d) => (
              <button
                key={d}
                onClick={() => setDayFilter(d)}
                aria-pressed={dayFilter === d}
                className={`rounded-full px-3.5 py-1.5 text-sm font-bold border ${
                  dayFilter === d ? 'bg-brand text-white border-brand' : 'bg-white text-stone-700 border-stone-300 hover:border-brand'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          {adding && (
            <div className="mt-5 rounded-2xl border-2 border-gold bg-gold-light/40 p-4">
              <p className="font-bold mb-3">Kelas baru</p>
              <ClassForm
                key={`new-${dayFilter}`}
                subjects={data.subjects}
                initial={blank}
                busy={busy}
                submitLabel="Tambah"
                onCancel={() => setAdding(false)}
                onSubmit={async (d) => {
                  if (await run({ action: 'addClass', class: d }, 'Kelas baru ditambah.')) setAdding(false);
                }}
              />
            </div>
          )}

          <div className="mt-5 space-y-6">
            {days.map((day) => {
              const items = data.classes
                .filter((c) => c.day === day)
                .sort((a, b) => a.start.localeCompare(b.start) || a.teacher.localeCompare(b.teacher));
              if (dayFilter === 'Semua' && items.length === 0) return null;
              return (
                <div key={day}>
                  <h3 className="text-lg font-black text-stone-800 border-b border-stone-200 pb-1">
                    {day} <span className="text-sm font-semibold text-stone-400">· {items.length} kelas</span>
                  </h3>
                  {items.length === 0 && <p className="py-3 text-stone-500">Tiada kelas.</p>}
                  <ul className="divide-y divide-stone-100">
                    {items.map((c) =>
                      editingId === c.id ? (
                        <li key={c.id} className="py-4">
                          <ClassForm
                            subjects={data.subjects}
                            initial={{ subject: c.subject, teacher: c.teacher, day: c.day, start: c.start, end: c.end }}
                            busy={busy}
                            submitLabel="Simpan"
                            onCancel={() => setEditingId(null)}
                            onSubmit={async (d) => {
                              if (await run({ action: 'updateClass', id: c.id, class: d }, 'Kelas dikemas kini.'))
                                setEditingId(null);
                            }}
                          />
                        </li>
                      ) : (
                        <li key={c.id ?? `${c.day}-${c.start}-${c.teacher}`} className="py-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="w-full sm:w-36 shrink-0 text-sm font-bold text-stone-500">{formatRange(c)}</span>
                          <span
                            className={`rounded-lg border-l-4 px-2.5 py-1 text-sm font-bold ${colorClass(
                              subjectMap[c.subject]?.color ?? 'stone',
                            )}`}
                          >
                            {subjectMap[c.subject]?.name ?? 'Kelas'}
                          </span>
                          <span className="text-stone-700">{c.teacher}</span>
                          {data.fromDb && (
                            <span className="ml-auto flex gap-1 shrink-0">
                              <button
                                onClick={() => {
                                  setEditingId(c.id!);
                                  setAdding(false);
                                }}
                                className="p-2 rounded-full hover:bg-stone-100"
                                aria-label={`Ubah kelas ${c.teacher} ${c.day}`}
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button
                                disabled={busy}
                                onClick={() => {
                                  const name = subjectMap[c.subject]?.name ?? 'kelas';
                                  if (window.confirm(`Padam ${name} (${c.teacher}), ${c.day} ${formatRange(c)}?`))
                                    run({ action: 'deleteClass', id: c.id }, 'Kelas dipadam.');
                                }}
                                className="p-2 rounded-full hover:bg-red-50 text-red-600"
                                aria-label={`Padam kelas ${c.teacher} ${c.day}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </span>
                          )}
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Jenis kelas */}
        <section className="rounded-3xl bg-white border border-stone-200 p-5 sm:p-6">
          <h2 className="text-2xl font-black text-brand">Jenis kelas & aktiviti</h2>
          <p className="mt-1 text-stone-600">Nama dan warna yang dipaparkan dalam jadual di laman utama.</p>
          <ul className="mt-3 divide-y divide-stone-100">
            {data.subjects.map((s) => (
              <SubjectRow
                key={`${s.id}-${s.name}-${s.color}`}
                subject={s}
                count={data.classes.filter((c) => c.subject === s.id).length}
                busy={busy || !data.fromDb}
                onSave={(v) => run({ action: 'updateSubject', id: s.id, subject: v }, 'Jenis kelas dikemas kini.')}
                onDelete={() => {
                  if (window.confirm(`Padam jenis kelas "${s.name}"?`))
                    run({ action: 'deleteSubject', id: s.id }, 'Jenis kelas dipadam.');
                }}
              />
            ))}
          </ul>
          {data.fromDb && (
            <form
              className="mt-4 rounded-2xl bg-stone-50 p-4"
              onSubmit={async (e) => {
                e.preventDefault();
                if (await run({ action: 'addSubject', subject: newSubject }, 'Jenis kelas baru ditambah.'))
                  setNewSubject({ name: '', color: 'emerald' });
              }}
            >
              <p className="font-bold mb-2">Tambah jenis kelas / aktiviti baru</p>
              <SubjectFields
                name={newSubject.name}
                color={newSubject.color}
                setName={(name) => setNewSubject({ ...newSubject, name })}
                setColor={(color) => setNewSubject({ ...newSubject, color })}
              />
              <button type="submit" disabled={busy || !newSubject.name.trim()} className={`${btn} mt-3 bg-brand hover:bg-brand-dark text-white`}>
                <Plus className="w-4 h-4" /> Tambah
              </button>
            </form>
          )}
        </section>
      </main>
    </div>
  );
};
