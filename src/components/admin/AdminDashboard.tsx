'use client';

import React, { useState } from 'react';
import { CalendarDays, DoorOpen, ExternalLink, Images, LogOut, Megaphone, Radio, Trophy, Users } from 'lucide-react';
import type { ClassItem, Subject } from '../../data';
import { KariahData, KariahPanel } from './KariahPanel';
import { JuaraPanel } from './JuaraPanel';
import { TimetablePanel, btn } from './TimetablePanel';
import { GaleriPanel } from './GaleriPanel';
import type { GaleriData } from '../../server/galeri';
import { KelasDibukaPanel } from './KelasDibukaPanel';
import type { KelasDibukaData } from '../../server/kelasDibuka';
import { SiaranPanel } from './SiaranPanel';
import type { SiaranData } from '../../server/siaran';
import { SenaraiSurauSection } from './SenaraiSurauSection';
import type { SurauKariahData } from '../../server/surauKariah';

type Tab = 'siaran' | 'ahli' | 'pengumuman' | 'kelas' | 'juara' | 'galeri' | 'jadual';

const TABS: { id: Tab; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'siaran', label: 'Siaran surau', icon: Radio },
  { id: 'ahli', label: 'Ahli kariah', icon: Users },
  { id: 'pengumuman', label: 'Pengumuman & blast', icon: Megaphone },
  { id: 'kelas', label: 'Kelas dibuka', icon: DoorOpen },
  { id: 'juara', label: 'Juara Kongsi', icon: Trophy },
  { id: 'galeri', label: 'Galeri', icon: Images },
  { id: 'jadual', label: 'Jadual kelas', icon: CalendarDays },
];

export const AdminDashboard: React.FC<{
  timetable: { subjects: Subject[]; classes: ClassItem[]; fromDb: boolean };
  kariah: KariahData;
  galeri: GaleriData;
  kelasDibuka: KelasDibukaData;
  siaran: SiaranData;
  surauKariah: SurauKariahData;
  userName: string;
}> = ({ timetable, kariah, galeri, kelasDibuka, siaran, surauKariah, userName }) => {
  const [tab, setTab] = useState<Tab>('siaran');

  return (
    <div className="min-h-screen bg-cream text-stone-900">
      <header className="bg-brand text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center gap-3">
          <img src="/delta-aq-sar-logo-kecil.webp" alt="" className="w-10 h-10 rounded-full bg-white object-contain" />
          <div>
            <p className="font-black text-lg leading-tight">Dashboard Admin</p>
            <p className="text-sm text-white/70">Salam, {userName}</p>
          </div>
          <div className="ml-auto flex gap-2">
            <a href="/" target="_blank" className={`${btn} bg-white/10 hover:bg-white/20`}>
              <ExternalLink className="w-4 h-4" /> Lihat laman
            </a>
            <a href="/signout-with-chatgpt?return_to=%2Fadmin" target="_top" className={`${btn} bg-white/10 hover:bg-white/20`}>
              <LogOut className="w-4 h-4" /> Keluar
            </a>
          </div>
        </div>
        <nav className="max-w-5xl mx-auto px-4 sm:px-6 flex gap-1 overflow-x-auto">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              aria-pressed={tab === id}
              className={`shrink-0 inline-flex items-center gap-2 rounded-t-2xl px-4 py-3 text-sm font-bold ${
                tab === id ? 'bg-cream text-brand' : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className="w-4 h-4" /> {label}
            </button>
          ))}
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Semua panel kekal dimuatkan supaya data tidak hilang bila tukar tab. */}
        <div className={tab === 'ahli' || tab === 'pengumuman' ? '' : 'hidden'}>
          <KariahPanel initial={kariah} view={tab === 'pengumuman' ? 'pengumuman' : 'ahli'} />
        </div>
        <div className={tab === 'ahli' ? '' : 'hidden'}>
          <SenaraiSurauSection data={surauKariah} />
        </div>
        <div className={tab === 'siaran' ? '' : 'hidden'}>
          <SiaranPanel initial={siaran} />
        </div>
        <div className={tab === 'kelas' ? '' : 'hidden'}>
          <KelasDibukaPanel initial={kelasDibuka} />
        </div>
        <div className={tab === 'juara' ? '' : 'hidden'}>
          <JuaraPanel initial={kariah} />
        </div>
        <div className={tab === 'galeri' ? '' : 'hidden'}>
          <GaleriPanel initial={galeri} />
        </div>
        <div className={tab === 'jadual' ? '' : 'hidden'}>
          <TimetablePanel initial={timetable} />
        </div>
      </main>
    </div>
  );
};
