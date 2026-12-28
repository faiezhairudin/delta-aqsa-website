"use client";

import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, HandHeart, HelpCircle, MessageCircle, X } from 'lucide-react';
import { CENTRE_PHONE, whatsappLink } from '../data';

/** Pilihan soalan. Setiap satu buka WhatsApp admin dengan mesej siap ditulis. */
const TOPICS = [
  {
    icon: BookOpen,
    label: 'Tanya tentang kelas',
    hint: 'Jadual, guru, daftar kelas',
    text: 'Assalamualaikum admin DELTA AQ SAR. Saya ingin bertanya tentang kelas:\n',
  },
  {
    icon: HandHeart,
    label: 'Tanya tentang infak',
    hint: 'Infak bulanan, tabung, resit',
    text: 'Assalamualaikum admin DELTA AQ SAR. Saya ingin bertanya tentang infak:\n',
  },
  {
    icon: HelpCircle,
    label: 'Soalan lain',
    hint: 'Apa-apa pertanyaan',
    text: 'Assalamualaikum admin DELTA AQ SAR. ',
  },
];

export const WhatsappButton: React.FC = () => {
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  // Bila menu ditutup dengan Esc atau butang Tutup, fokus kembali ke butang "Tanya admin"
  const returnFocus = useRef(false);

  const close = (restoreFocus: boolean) => {
    returnFocus.current = restoreFocus;
    setOpen(false);
  };

  // Menu muncul sebelum butang dalam DOM, jadi alihkan fokus ke pilihan pertama bila dibuka
  // supaya pengguna papan kekunci boleh terus Tab melalui pilihan.
  useEffect(() => {
    if (open) {
      firstLinkRef.current?.focus();
    } else if (returnFocus.current) {
      returnFocus.current = false;
      triggerRef.current?.focus();
    }
  }, [open]);

  // Tutup bila tekan Esc atau klik di luar
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close(true);
    const onClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) close(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  return (
    <div ref={boxRef} className="fixed bottom-24 lg:bottom-5 right-4 lg:right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          id="whatsapp-admin-menu"
          role="dialog"
          aria-label="Hubungi admin melalui WhatsApp"
          className="w-[min(20rem,calc(100vw-2.5rem))] rounded-2xl bg-white shadow-2xl ring-1 ring-stone-200 overflow-hidden"
        >
          <div className="bg-[#075E54] text-white px-4 py-3 flex items-start justify-between gap-3">
            <div>
              <p className="font-bold leading-tight">Hubungi admin</p>
              <p className="text-xs text-white/80 mt-0.5">
                WhatsApp {CENTRE_PHONE.display}. Kami balas secepat mungkin, insya-Allah.
              </p>
            </div>
            <button
              type="button"
              onClick={() => close(true)}
              aria-label="Tutup"
              className="p-1 -m-1 rounded hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <ul className="p-2">
            {TOPICS.map(({ icon: Icon, label, hint, text }, i) => (
              <li key={label}>
                <a
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={whatsappLink(text)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => close(true)}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 hover:bg-emerald-50 focus-visible:bg-emerald-50 focus-visible:ring-2 focus-visible:ring-emerald-600 outline-none"
                >
                  <span className="w-10 h-10 shrink-0 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-stone-900">{label}</span>
                    <span className="block text-xs text-stone-500">{hint}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        ref={triggerRef}
        type="button"
        onClick={() => (open ? close(true) : setOpen(true))}
        aria-expanded={open}
        aria-controls="whatsapp-admin-menu"
        aria-label={open ? 'Tutup menu WhatsApp' : 'Tanya admin di WhatsApp'}
        className="flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb757] text-white font-bold shadow-xl transition-colors h-14 justify-center w-14 lg:w-auto lg:pl-4 lg:pr-5"
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        <span className="hidden lg:inline">{open ? 'Tutup' : 'Tanya admin'}</span>
      </button>
    </div>
  );
};
