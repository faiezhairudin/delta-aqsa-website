import React, { useMemo, useRef, useState } from 'react';
import { ArrowLeft, ChevronRight, MessageCircle, MousePointerClick, X } from 'lucide-react';
import { ClassItem, DAYS, Day, Subject, formatRange, formatTime, whatsappLink } from '../data';

type SubjectMap = Record<string, Subject>;

// ---------- Slot masa (lajur atas) ----------
// Kelas dikumpul ikut jam mula. Label masa di atas dikira dari kelas sebenar,
// jadi bila admin ubah jadual di /admin, lajur ikut sekali.

const SLOTS = [
  { id: 'pagi', label: 'Pagi', fromHour: 0 },
  { id: 'tgh', label: 'Tengah hari', short: 'Tgh hari', fromHour: 11 },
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
  return `${shortTime(start)}–${shortTime(end)}`;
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

        {/* Grid: hari di kiri, waktu di atas. Semua kotak sama saiz supaya kemas. */}
        <div className="mt-10 rounded-2xl sm:rounded-3xl border border-white/15 bg-white/[0.04] p-1.5 sm:p-3">
          <table className="w-full table-fixed border-separate border-spacing-1 sm:border-spacing-2">
            <thead>
              <tr>
                <th className="w-16 sm:w-36" />
                {slots.map((s) => (
                  <th key={s.id} className="pb-1 sm:pb-2 text-center">
                    <span className="block text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.15em] text-gold">
                      {'short' in s ? (
                        <>
                          <span className="sm:hidden">{s.short}</span>
                          <span className="hidden sm:inline">{s.label}</span>
                        </>
                      ) : (
                        s.label
                      )}
                    </span>
                    <span className="mt-0.5 block text-base sm:text-2xl font-black tracking-tight text-white">
                      {slotRange(s.items)}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {DAYS.map((day) => (
                <tr key={day}>
                  <th
                    scope="row"
                    className="pl-1.5 sm:pl-4 text-left text-[13px] sm:text-lg font-black tracking-tight text-white"
                  >
                    {day}
                  </th>
                  {slots.map((s) => {
                    const items = cellItems(day, s.id);
                    if (items.length === 0)
                      return (
                        <td key={s.id} className="p-0">
                          <div className="h-14 sm:h-20 rounded-lg sm:rounded-xl border border-dashed border-white/10" />
                        </td>
                      );
                    const active = sel?.kind === 'cell' && sel.day === day && sel.slot === s.id;
                    const hasTeacher = teacherSel ? items.some((c) => c.teacher === teacherSel) : false;
                    const lit = active || hasTeacher;
                    const dim = teacherSel && !hasTeacher;
                    const subjectIds = [...new Set(items.map((c) => c.subject))];
                    return (
                      <td key={s.id} className="p-0">
                        <button
                          onClick={() => choose(active ? null : { kind: 'cell', day, slot: s.id })}
                          aria-pressed={active}
                          aria-label={`${day}, ${s.label}: ${items.length} kelas`}
                          className={`group w-full h-14 sm:h-20 rounded-lg sm:rounded-xl flex flex-col items-center justify-center gap-1 sm:gap-1.5 transition-all ${
                            lit
                              ? 'bg-gold text-brand-dark shadow-lg shadow-gold/20 scale-[1.03]'
                              : 'bg-white/[0.09] text-white ring-1 ring-white/15 hover:ring-2 hover:ring-gold'
                          } ${dim ? 'opacity-50' : ''}`}
                        >
                          <span className="flex items-baseline gap-1 leading-none">
                            <span className="text-xl sm:text-3xl font-black tabular-nums">{items.length}</span>
                            <span className="hidden sm:inline text-xs font-extrabold uppercase tracking-wider opacity-70">
                              kelas
                            </span>
                          </span>
                          <span className="flex gap-1">
                            {subjectIds.map((id) => (
                              <span
                                key={id}
                                className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full ${dotClass(subjectMap, id)} ${
                                  lit ? 'ring-1 ring-brand-dark/40' : ''
                                }`}
                              />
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
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5">
          {usedSubjects.map((s) => (
            <span key={s.id} className="flex items-center gap-2.5 text-sm font-semibold text-white/85">
              <span className={`w-3 h-3 shrink-0 rounded-full ${dotClass(subjectMap, s.id)}`} />
              {s.name}
            </span>
          ))}
        </div>

        {/* Butiran: kelas dalam kotak dipilih, atau jadual seorang guru */}
        <div ref={detailRef} className="mt-8 scroll-mt-24">
          {sel === null && (
            <div className="rounded-2xl border border-white/15 bg-white/[0.04] px-5 py-4 flex items-center gap-3 text-sm sm:text-base font-semibold text-white/75">
              <MousePointerClick className="w-5 h-5 shrink-0 text-gold" />
              Tekan kotak dalam jadual, atau pilih nama ustaz / ustazah di bawah.
            </div>
          )}

          {sel?.kind === 'cell' && (
            <DetailCard
              eyebrow={SLOTS.find((s) => s.id === sel.slot)!.label}
              title={sel.day}
              onClose={() => setSel(null)}
            >
              {cellItems(sel.day, sel.slot).map((c, i) => (
                <ClassRow key={c.id ?? i} cls={c} subjectMap={subjectMap}>
                  <button
                    onClick={() => choose({ kind: 'teacher', name: c.teacher }, sel)}
                    className="group inline-flex items-center gap-1 text-base sm:text-lg font-black text-white hover:text-gold text-left"
                  >
                    {c.teacher}
                    <ChevronRight className="w-4 h-4 text-gold transition-transform group-hover:translate-x-0.5" />
                  </button>
                </ClassRow>
              ))}
            </DetailCard>
          )}

          {sel?.kind === 'teacher' && (
            <DetailCard
              eyebrow="Jadual guru"
              title={sel.name}
              onClose={() => setSel(null)}
              onBack={backTo ? () => choose(backTo) : undefined}
            >
              {DAYS.flatMap((d) =>
                classes
                  .filter((c) => c.teacher === sel.name && c.day === d)
                  .sort((a, b) => a.start.localeCompare(b.start)),
              ).map((c, i) => (
                <ClassRow key={c.id ?? i} cls={c} subjectMap={subjectMap}>
                  <p className="text-base sm:text-lg font-black text-white">{c.day}</p>
                </ClassRow>
              ))}
            </DetailCard>
          )}
        </div>

        {/* Senarai ustaz / ustazah */}
        <div className="mt-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.15em] text-gold">Lihat jadual ustaz / ustazah</p>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
            {teachers.map((t) => {
              const active = teacherSel === t;
              return (
                <button
                  key={t}
                  onClick={() => choose(active ? null : { kind: 'teacher', name: t })}
                  aria-pressed={active}
                  className={`rounded-xl px-3 py-3 text-sm font-extrabold text-center transition-colors ${
                    active
                      ? 'bg-gold text-brand-dark'
                      : 'bg-white/[0.07] text-white ring-1 ring-white/15 hover:ring-gold'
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
  eyebrow: string;
  title: string;
  onClose: () => void;
  onBack?: () => void;
  children: React.ReactNode;
}> = ({ eyebrow, title, onClose, onBack, children }) => (
  <div className="rounded-2xl sm:rounded-3xl bg-white/[0.06] ring-1 ring-gold/60 overflow-hidden">
    <div className="flex items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-white/10">
      <div className="flex items-center gap-2 min-w-0">
        {onBack && (
          <button onClick={onBack} aria-label="Kembali" className="-ml-1.5 rounded-full p-1.5 text-gold hover:bg-white/10">
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}
        <div className="min-w-0">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-gold">{eyebrow}</p>
          <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white truncate">{title}</h3>
        </div>
      </div>
      <button onClick={onClose} aria-label="Tutup" className="rounded-full p-2 text-white/70 hover:bg-white/10 hover:text-white">
        <X className="w-5 h-5" />
      </button>
    </div>
    <ul className="divide-y divide-white/10">{children}</ul>
  </div>
);

const ClassRow: React.FC<{ cls: ClassItem; subjectMap: SubjectMap; children: React.ReactNode }> = ({
  cls,
  subjectMap,
  children,
}) => (
  <li className="flex items-center gap-3 sm:gap-4 px-5 sm:px-7 py-3.5">
    <span className={`w-3 h-3 shrink-0 rounded-full ${dotClass(subjectMap, cls.subject)}`} />
    <div className="min-w-0 flex-1">
      {children}
      <p className="text-sm font-semibold text-white/70 truncate">{subjectName(subjectMap, cls.subject)}</p>
    </div>
    <p className="shrink-0 text-right text-sm sm:text-base font-extrabold text-gold tabular-nums">{formatRange(cls)}</p>
  </li>
);
