import React, { useState } from 'react';
import { MessageCircle, Moon, Sun, Sunrise } from 'lucide-react';
import {
  ClassItem,
  DAYS,
  SESSIONS,
  SESSION_HINT,
  Session,
  Subject,
  colorClass,
  formatRange,
  groupByTime,
  sessionOf,
  whatsappLink,
} from '../data';

type SubjectMap = Record<string, Subject>;
const SubjectsContext = React.createContext<SubjectMap>({});

const sessionIcon: Record<Session, React.ReactNode> = {
  Pagi: <Sunrise className="w-6 h-6" />,
  'Tengah Hari & Petang': <Sun className="w-6 h-6" />,
  Malam: <Moon className="w-6 h-6" />,
};

const ClassChip: React.FC<{ cls: ClassItem; compact?: boolean }> = ({ cls, compact }) => {
  const subject = React.useContext(SubjectsContext)[cls.subject];
  return (
    <div className={`rounded-xl border-l-4 px-3 ${compact ? 'py-1.5' : 'py-2.5'} ${colorClass(subject?.color ?? 'stone')}`}>
      <p className={`font-bold leading-snug ${compact ? 'text-[13px]' : 'text-sm'}`}>{subject?.name ?? 'Kelas'}</p>
      <p className={`${compact ? 'text-xs' : 'text-sm'} opacity-80`}>{cls.teacher}</p>
    </div>
  );
};

const registerText =
  'Assalamualaikum DELTA AQ SAR. Saya nak tanya kelas baru yang dibuka untuk pendaftaran.\nNama:\nUmur pelajar:\nKelas yang diminati:';

/** Pilih waktu, kemudian kelas untuk waktu itu dipaparkan. */
const SessionPicker: React.FC<{ classes: ClassItem[] }> = ({ classes }) => {
  const [session, setSession] = useState<Session>('Pagi');
  const daysWithClasses = DAYS.filter((d) => classes.some((c) => c.day === d));
  const items = classes.filter((c) => sessionOf(c) === session);

  return (
    <div>
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        {SESSIONS.map((s) => {
          const active = s === session;
          return (
            <button
              key={s}
              onClick={() => setSession(s)}
              aria-pressed={active}
              className={`rounded-2xl sm:rounded-3xl p-3 sm:p-6 text-left transition-all border-2 ${
                active
                  ? 'bg-gold border-gold text-brand-dark shadow-xl'
                  : 'bg-white/[0.06] backdrop-blur-sm border-white/15 text-white hover:border-gold'
              }`}
            >
              <span className={active ? 'text-brand-dark' : 'text-gold'}>{sessionIcon[s]}</span>
              <span className="mt-2 block font-black text-sm sm:text-2xl leading-tight">{s}</span>
              <span className={`mt-1 hidden sm:block text-sm ${active ? 'text-brand-dark/70' : 'text-white/60'}`}>
                {SESSION_HINT[s]}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
        {daysWithClasses
          .filter((d) => items.some((c) => c.day === d))
          .map((day) => (
            <div key={day} className="rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-sm p-5">
              <p className="text-xl font-black text-gold">{day}</p>
              {groupByTime(items.filter((c) => c.day === day)).map((g) => (
                <div key={g.start} className="mt-3">
                  <p className="text-sm font-bold text-white/60">{formatRange(g)}</p>
                  <div className="mt-2 space-y-2">
                    {g.items.map((c) => (
                      <ClassChip key={c.id ?? `${c.subject}-${c.teacher}`} cls={c} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
      </div>
    </div>
  );
};

/** Jadual penuh: semua hari dan waktu dalam satu paparan. */
const FullTimetable: React.FC<{ classes: ClassItem[] }> = ({ classes }) => {
  const daysWithClasses = DAYS.filter((d) => classes.some((c) => c.day === d));
  const daysWithout = DAYS.filter((d) => !daysWithClasses.includes(d));
  return (
  <>
    {/* Desktop */}
    <div className="hidden lg:block rounded-3xl border border-white/15 overflow-hidden">
      <table className="w-full table-fixed text-left">
        <thead>
          <tr className="bg-white/10 text-gold">
            <th className="w-32 px-5 py-4 text-sm font-bold uppercase tracking-wider">Hari</th>
            {SESSIONS.map((s) => (
              <th key={s} className="px-4 py-4">
                <span className="block text-lg font-black">{s}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {DAYS.map((day, i) => {
            const dayItems = classes.filter((c) => c.day === day);
            return (
              <tr key={day} className={`border-t border-white/15 ${i % 2 ? 'bg-white/[0.03]' : 'bg-white/[0.06]'}`}>
                <td className="px-5 py-4 font-black text-lg text-white align-top">{day}</td>
                {SESSIONS.map((s) => {
                  const groups = groupByTime(dayItems.filter((c) => sessionOf(c) === s));
                  return (
                    <td key={s} className="px-3 py-3 align-top">
                      {groups.length === 0 ? (
                        <span className="block py-2 text-white/30">–</span>
                      ) : (
                        groups.map((g) => (
                          <div key={g.start} className="mb-3 last:mb-0">
                            <p className="text-xs font-bold text-white/60 mb-1.5">{formatRange(g)}</p>
                            <div className="space-y-1.5">
                              {g.items.map((c) => (
                                <ClassChip key={c.id ?? `${c.subject}-${c.teacher}`} cls={c} compact />
                              ))}
                            </div>
                          </div>
                        ))
                      )}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>

    {/* Telefon */}
    <div className="lg:hidden space-y-4">
      {daysWithClasses.map((day) => {
        const dayItems = classes.filter((c) => c.day === day);
        return (
          <div key={day} className="rounded-3xl border border-white/15 overflow-hidden">
            <p className="bg-white/10 text-gold font-black text-xl px-5 py-3">{day}</p>
            <div className="p-4 space-y-4">
              {groupByTime(dayItems).map((g) => (
                <div key={g.start}>
                  <p className="text-sm font-bold text-white/60 mb-1.5">
                    {sessionOf(g)} · {formatRange(g)}
                  </p>
                  <div className="space-y-1.5">
                    {g.items.map((c) => (
                      <ClassChip key={c.id ?? `${c.subject}-${c.teacher}`} cls={c} compact />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
      {daysWithout.length > 0 && (
        <p className="text-sm text-white/60 px-1">Tiada kelas pada hari {daysWithout.join(', ')}.</p>
      )}
    </div>
  </>
  );
};

export const Timetable: React.FC<{ subjects: Subject[]; classes: ClassItem[] }> = ({ subjects, classes }) => {
  const subjectMap = React.useMemo(() => Object.fromEntries(subjects.map((s) => [s.id, s])), [subjects]);
  const usedSubjects = subjects.filter((s) => classes.some((c) => c.subject === s.id));
  return (
  <SubjectsContext.Provider value={subjectMap}>
  <section id="jadual" className="border-t border-white/10 py-20 md:py-28">
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-sm font-bold uppercase tracking-widest text-gold">Kelas sedang berjalan</p>
        <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">Jadual kelas</h2>
        <p className="mt-4 text-lg text-white/70">
          {classes.length} kelas setiap minggu di Surau Ar-Rawdhah. Pilih waktu yang sesuai untuk lihat kelas dan guru.
        </p>
      </div>

      <div className="mt-10">
        <SessionPicker classes={classes} />
      </div>

      {/* Daftar kelas baru */}
      <div className="mt-10 rounded-3xl bg-gold p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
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

      <div className="mt-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          <h3 className="text-2xl sm:text-4xl font-black tracking-tight text-white">Jadual penuh seminggu</h3>
          <div className="flex flex-wrap gap-2">
            {usedSubjects.map((s) => (
              <span key={s.id} className={`rounded-full border px-3 py-1 text-xs font-bold ${colorClass(s.color)}`}>
                {s.name}
              </span>
            ))}
          </div>
        </div>
        <FullTimetable classes={classes} />
      </div>
    </div>
  </section>
  </SubjectsContext.Provider>
  );
};
