import React, { useMemo, useRef, useState } from 'react';
import { ArrowLeft, MessageCircle, MousePointerClick, X } from 'lucide-react';
import { ClassItem, DAYS, Day, Subject, formatRange, formatTime, whatsappLink } from '../data';

type SubjectMap = Record<string, Subject>;

// ---------- Slot masa (lajur atas) ----------
// Kelas dikumpul ikut jam mula. Label masa di atas dikira dari kelas sebenar,
// jadi bila admin ubah jadual di /admin, lajur ikut sekali.

const SLOTS = [
  { id: 'pagi', label: 'Pagi', fromHour: 0 },
  { id: 'tgh', label: 'Tengah hari', fromHour: 11 },
  { id: 'petang', label: 'Petang', fromHour: 13 },
  { id: 'malam', label: 'Malam', fromHour: 19 },
] as const;
type SlotId = (typeof SLOTS)[number]['id'];

const slotOf = (c: Pick<ClassItem, 'start'>): SlotId => {
  const h = parseInt(c.start.slice(0, 2), 10);
  let id: SlotId = 'pagi';
  for (const s of SLOTS) if (h >= s.fromHour) id = s.id;
  return id;
};

/** '09:00' -> '9', '22:30' -> '10.30' */
const shortTime = (t: string) => formatTime(t).replace('.00', '').split(' ')[0];

const slotRange = (items: ClassItem[]) => {
  const start = items.map((c) => c.start).sort()[0];
  const end = items.map((c) => c.end).sort().at(-1)!;
  const suffix = formatTime(end).split(' ')[1];
  return `${shortTime(start)} – ${shortTime(end)} ${suffix}`;
};

const subjectName = (map: SubjectMap, id: string) => map[id]?.name ?? 'Kelas';

/** Warna titik yang terang supaya jelas atas latar hijau gelap. */
const DOT: Record<string, string> = {
  emerald: 'bg-emerald-400',
  amber: 'bg-amber-300',
  sky: 'bg-sky-400',
  rose: 'bg-rose-400',
  violet: 'bg-violet-400',
  orange: 'bg-orange-400',
  teal: 'bg-teal-300',
  stone: 'bg-stone-300',
};
const dotClass = (map: SubjectMap, id: string) => DOT[map[id]?.color ?? 'stone'] ?? DOT.stone;

type Selection = { kind: 'cell'; day: Day; slot: SlotId } | { kind: 'teacher'; name: string } | null;

export const Timetable: React.FC<{ subjects: Subject[]; classes: ClassItem[] }> = ({ subjects, classes }) => {
  const subjectMap = useMemo<SubjectMap>(() => Object.fromEntries(subjects.map((s) => [s.id, s])), [subjects]);
  const [sel, setSel] = useState<Selection>(null);
  const [backTo, setBackTo] = useState<Selection>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  const slots = SLOTS.map((s) => ({ ...s, items: classes.filter((c) => slotOf(c) === s.id) })).filter(
    (s) => s.items.length > 0,
  );
  const teachers = [...new Set(classes.map((c) => c.teacher))].sort((a, b) => a.localeCompare(b));
  const usedSubjects = subjects.filter((s) => classes.some((c) => c.subject === s.id));

  const cellItems = (day: Day, slot: SlotId) => classes.filter((c) => c.day === day && slotOf(c) === slot);

  const choose = (next: Selection, from: Selection = null) => {
    setSel(next);
    setBackTo(from);
    // Di telefon, panel butiran ada di bawah grid: bawa pelawat ke situ.
    requestAnimationFrame(() => detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }));
  };

  const teacherSel = sel?.kind === 'teacher' ? sel.name : null;

  return (
    <section id="jadual" className="border-t border-white/10 py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-gold">Kelas sedang berjalan</p>
          <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">Jadual kelas</h2>
          <p className="mt-4 text-lg text-white/70">
            {classes.length} kelas setiap minggu di Surau Ar-Rawdhah. Tekan mana-mana kotak untuk lihat kelas dan guru.
          </p>
        </div>

        {/* Grid: hari di kiri, waktu di atas */}
        <div className="mt-10 rounded-2xl sm:rounded-3xl border border-white/15 overflow-hidden">
          <table className="w-full table-fixed border-collapse text-left">
            <thead>
              <tr className="bg-white/10">
                <th className="w-[4.5rem] sm:w-32 px-2 sm:px-5 py-3 text-[11px] sm:text-sm font-bold uppercase tracking-wider text-gold">
                  Hari
                </th>
                {slots.map((s) => (
                  <th key={s.id} className="px-1 sm:px-4 py-3 text-center sm:text-left border-l border-white/10">
                    <span className="block text-[11px] sm:text-sm font-bold uppercase tracking-wider text-gold">
                      {s.label}
                    </span>
                    <span className="block text-xs sm:text-lg font-black text-white leading-tight">{slotRange(s.items)}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DAYS.map((day, i) => (
                <tr key={day} className={`border-t border-white/10 ${i % 2 ? 'bg-white/[0.03]' : 'bg-white/[0.06]'}`}>
                  <th scope="row" className="px-2 sm:px-5 py-2 text-sm sm:text-lg font-black text-white">
                    {day}
                  </th>
                  {slots.map((s) => {
                    const items = cellItems(day, s.id);
                    if (items.length === 0)
                      return (
                        <td key={s.id} className="border-l border-white/10 text-center text-white/20">
                          –
                        </td>
                      );
                    const active = sel?.kind === 'cell' && sel.day === day && sel.slot === s.id;
                    const hasTeacher = teacherSel ? items.some((c) => c.teacher === teacherSel) : false;
                    const dim = teacherSel && !hasTeacher;
                    const subjectIds = [...new Set(items.map((c) => c.subject))];
                    return (
                      <td key={s.id} className="border-l border-white/10 p-1 sm:p-2 align-top">
                        <button
                          onClick={() => choose(active ? null : { kind: 'cell', day, slot: s.id })}
                          aria-pressed={active}
                          aria-label={`${day}, ${s.label}: ${items.length} kelas`}
                          className={`w-full h-full min-h-[3.5rem] rounded-xl p-1.5 sm:p-3 text-left transition-all border-2 ${
                            active || hasTeacher
                              ? 'bg-gold border-gold text-brand-dark shadow-lg'
                              : 'bg-white/[0.07] border-white/10 text-white hover:border-gold'
                          } ${dim ? 'opacity-30' : ''}`}
                        >
                          <span className="block text-sm sm:text-base font-black leading-none">
                            {items.length}
                            <span className="font-bold text-[11px] sm:text-sm"> kelas</span>
                          </span>
                          {/* Telefon: titik warna. Desktop: nama kelas. */}
                          <span className="mt-1.5 flex flex-wrap gap-1 sm:hidden">
                            {subjectIds.map((id) => (
                              <span key={id} className={`w-2.5 h-2.5 rounded-full ${dotClass(subjectMap, id)}`} />
                            ))}
                          </span>
                          <span className="mt-2 hidden sm:block space-y-1">
                            {subjectIds.map((id) => (
                              <span key={id} className="flex items-start gap-1.5 text-xs leading-snug">
                                <span className={`mt-1 w-2 h-2 shrink-0 rounded-full ${dotClass(subjectMap, id)}`} />
                                <span className={active || hasTeacher ? 'text-brand-dark/80' : 'text-white/75'}>
                                  {subjectName(subjectMap, id)}
                                </span>
                              </span>
                            ))}
                          </span>
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Petunjuk warna */}
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
          {usedSubjects.map((s) => (
            <span key={s.id} className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-white/70">
              <span className={`w-2.5 h-2.5 rounded-full ${dotClass(subjectMap, s.id)}`} />
              {s.name}
            </span>
          ))}
        </div>

        {/* Butiran: kelas dalam kotak dipilih, atau jadual seorang guru */}
        <div ref={detailRef} className="mt-6 scroll-mt-24">
          {sel === null && (
            <div className="rounded-3xl border border-dashed border-white/20 p-6 flex items-center gap-3 text-white/60">
              <MousePointerClick className="w-6 h-6 shrink-0 text-gold" />
              Tekan kotak dalam jadual untuk lihat kelas, atau pilih nama ustaz / ustazah di bawah untuk lihat jadual mereka.
            </div>
          )}

          {sel?.kind === 'cell' && (
            <DetailCard
              title={`${sel.day} · ${SLOTS.find((s) => s.id === sel.slot)!.label}`}
              onClose={() => setSel(null)}
            >
              {cellItems(sel.day, sel.slot).map((c, i) => (
                <ClassRow key={c.id ?? i} cls={c} subjectMap={subjectMap}>
                  <button
                    onClick={() => choose({ kind: 'teacher', name: c.teacher }, sel)}
                    className="text-lg font-black text-white underline decoration-gold decoration-2 underline-offset-4 hover:text-gold text-left"
                  >
                    {c.teacher}
                  </button>
                  <p className="text-sm text-white/70">{subjectName(subjectMap, c.subject)}</p>
                </ClassRow>
              ))}
            </DetailCard>
          )}

          {sel?.kind === 'teacher' && (
            <DetailCard
              title={`Jadual ${sel.name}`}
              onClose={() => setSel(null)}
              onBack={backTo ? () => choose(backTo) : undefined}
            >
              {DAYS.flatMap((d) =>
                classes
                  .filter((c) => c.teacher === sel.name && c.day === d)
                  .sort((a, b) => a.start.localeCompare(b.start)),
              ).map((c, i) => (
                <ClassRow key={c.id ?? i} cls={c} subjectMap={subjectMap}>
                  <p className="text-lg font-black text-white">{c.day}</p>
                  <p className="text-sm text-white/70">{subjectName(subjectMap, c.subject)}</p>
                </ClassRow>
              ))}
            </DetailCard>
          )}
        </div>

        {/* Senarai ustaz / ustazah */}
        <div className="mt-8">
          <p className="text-sm font-bold uppercase tracking-widest text-gold">Lihat jadual ustaz / ustazah</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {teachers.map((t) => {
              const active = teacherSel === t;
              return (
                <button
                  key={t}
                  onClick={() => choose(active ? null : { kind: 'teacher', name: t })}
                  aria-pressed={active}
                  className={`rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
                    active ? 'bg-gold border-gold text-brand-dark' : 'border-white/20 text-white hover:border-gold'
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        {/* Daftar kelas baru */}
        <div className="mt-12 rounded-3xl bg-gold p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-2xl sm:text-4xl font-black text-brand-dark leading-tight">Nak daftar kelas baru?</p>
            <p className="mt-2 text-brand-dark/80 text-lg max-w-xl">
              Tanya kami di WhatsApp kelas mana yang masih dibuka untuk pendaftaran.
            </p>
          </div>
          <a
            href={whatsappLink(registerText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-dark hover:bg-black text-white font-extrabold text-lg px-8 py-4 whitespace-nowrap transition-colors"
          >
            <MessageCircle className="w-6 h-6" /> Tanya di WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

const registerText =
  'Assalamualaikum DELTA AQ SAR. Saya nak tanya kelas baru yang dibuka untuk pendaftaran.\nNama:\nUmur pelajar:\nKelas yang diminati:';

const DetailCard: React.FC<{
  title: string;
  onClose: () => void;
  onBack?: () => void;
  children: React.ReactNode;
}> = ({ title, onClose, onBack, children }) => (
  <div className="rounded-3xl border border-gold/50 bg-white/[0.06] p-5 sm:p-7">
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2 min-w-0">
        {onBack && (
          <button onClick={onBack} aria-label="Kembali" className="rounded-full p-1.5 text-gold hover:bg-white/10">
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}
        <h3 className="text-xl sm:text-2xl font-black text-gold truncate">{title}</h3>
      </div>
      <button onClick={onClose} aria-label="Tutup" className="rounded-full p-1.5 text-white/60 hover:bg-white/10 hover:text-white">
        <X className="w-5 h-5" />
      </button>
    </div>
    <div className="mt-4 grid sm:grid-cols-2 gap-3">{children}</div>
  </div>
);

const ClassRow: React.FC<{ cls: ClassItem; subjectMap: SubjectMap; children: React.ReactNode }> = ({
  cls,
  subjectMap,
  children,
}) => (
  <div className="flex gap-3 rounded-2xl bg-white/[0.06] border border-white/10 p-4">
    <span className={`mt-1.5 w-3 h-3 shrink-0 rounded-full ${dotClass(subjectMap, cls.subject)}`} />
    <div className="min-w-0">
      {children}
      <p className="mt-1 text-sm font-bold text-gold">{formatRange(cls)}</p>
    </div>
  </div>
);
