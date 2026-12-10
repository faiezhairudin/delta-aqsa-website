import React from 'react';
import { MessageCircle } from 'lucide-react';
import { DAYS, KELAS, Kelas, Session, Slot, formatSlot, sessionOf, whatsappLink } from '../data';

const sessionStyle: Record<Session, string> = {
  Pagi: 'bg-gold-light text-brand-dark hover:bg-[#ead89f]',
  Petang: 'bg-stone-100 text-stone-800 hover:bg-stone-200',
  Malam: 'bg-brand text-white hover:bg-brand-dark',
};

const registerMessage = (k: Kelas, s: Slot) =>
  `Assalamualaikum DELTA AQ SAR. Saya nak daftar Kelas ${k.name}, ${s.day} ${formatSlot(s)}.\nNama pelajar:\nUmur:`;

const SlotChip: React.FC<{ kelas: Kelas; slot: Slot; showDay?: boolean }> = ({ kelas, slot, showDay }) => (
  <a
    href={whatsappLink(registerMessage(kelas, slot))}
    target="_blank"
    rel="noopener noreferrer"
    title={`Daftar Kelas ${kelas.name}, ${slot.day} ${formatSlot(slot)}`}
    className={`block rounded-xl px-3 py-2 text-sm font-bold transition-colors ${sessionStyle[sessionOf(slot.start)]}`}
  >
    {showDay ? (
      <span className="flex items-center justify-between gap-3">
        <span>{slot.day}</span>
        <span>{formatSlot(slot)}</span>
      </span>
    ) : (
      formatSlot(slot)
    )}
  </a>
);

const activeDays = DAYS.filter((d) => KELAS.some((k) => k.slots.some((s) => s.day === d)));

export const Timetable: React.FC = () => (
  <section id="jadual" className="py-20 md:py-28 bg-white">
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-gold">Pendaftaran kelas</p>
          <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight text-brand leading-tight">
            Jadual 4 kelas
          </h2>
          <p className="mt-4 text-lg text-stone-600">
            Semua kelas di Surau Ar-Rawdhah. Tekan masa yang sesuai untuk daftar terus melalui WhatsApp.
          </p>
        </div>
        <div className="flex gap-2 text-xs font-bold">
          {(['Pagi', 'Petang', 'Malam'] as Session[]).map((s) => (
            <span key={s} className={`rounded-full px-3 py-1.5 ${sessionStyle[s]}`}>
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Desktop: grid hari x kelas */}
      <div className="hidden md:block mt-12 rounded-3xl border border-stone-200 overflow-hidden">
        <table className="w-full table-fixed text-left">
          <thead>
            <tr className="bg-brand text-white">
              <th className="w-28 px-5 py-4 text-sm font-bold uppercase tracking-wider">Hari</th>
              {KELAS.map((k) => (
                <th key={k.id} className="px-4 py-4">
                  <span className="block text-xs font-semibold text-gold uppercase tracking-wider">Kelas</span>
                  <span className="block text-lg font-black">{k.name}</span>
                  {k.subject && <span className="block text-xs font-medium text-white/70">{k.subject}</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {activeDays.map((day, i) => (
              <tr key={day} className={i % 2 ? 'bg-stone-50' : 'bg-white'}>
                <td className="px-5 py-4 font-black text-stone-900 align-top">{day}</td>
                {KELAS.map((k) => {
                  const slots = k.slots.filter((s) => s.day === day);
                  return (
                    <td key={k.id} className="px-4 py-3 align-top">
                      {slots.length ? (
                        <div className="space-y-2">
                          {slots.map((s) => (
                            <SlotChip key={s.start} kelas={k} slot={s} />
                          ))}
                        </div>
                      ) : (
                        <span className="block py-2 text-stone-300">–</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Telefon: satu kad untuk setiap kelas */}
      <div className="md:hidden mt-10 space-y-4">
        {KELAS.map((k) => (
          <div key={k.id} className="rounded-3xl border border-stone-200 overflow-hidden">
            <div className="bg-brand text-white px-5 py-4">
              <span className="block text-xs font-semibold text-gold uppercase tracking-wider">Kelas</span>
              <span className="block text-xl font-black">{k.name}</span>
              {k.subject && <span className="block text-sm text-white/70">{k.subject}</span>}
            </div>
            <div className="p-4 space-y-2">
              {k.slots.map((s) => (
                <SlotChip key={`${s.day}-${s.start}`} kelas={k} slot={s} showDay />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl bg-cream p-6">
        <p className="text-stone-600">
          Tak pasti kelas mana sesuai? Kami bantu pilih ikut umur dan tahap bacaan.
        </p>
        <a
          href={whatsappLink('Assalamualaikum DELTA AQ SAR. Saya nak tanya tentang kelas mengaji.')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-brand hover:bg-brand-dark text-white font-bold px-6 py-3 whitespace-nowrap transition-colors"
        >
          <MessageCircle className="w-5 h-5" /> Tanya di WhatsApp
        </a>
      </div>
    </div>
  </section>
);
