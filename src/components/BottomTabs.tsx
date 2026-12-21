import React from 'react';
import { CalendarDays, Clock, Home, Sparkles, UserPlus } from 'lucide-react';
import type { PageId } from '../site';

const TABS: { id: PageId; href: string; label: string; icon: React.ElementType }[] = [
  { id: 'utama', href: '/', label: 'Utama', icon: Home },
  { id: 'waktu-solat', href: '/waktu-solat', label: 'Waktu Solat', icon: Clock },
  { id: 'jadual', href: '/jadual', label: 'Jadual', icon: CalendarDays },
  { id: 'kelas-dibuka', href: '/kelas-dibuka', label: 'Kelas Dibuka', icon: Sparkles },
  { id: 'daftar', href: '/daftar', label: 'Daftar', icon: UserPlus },
];

/** Tab terapung di bawah skrin telefon. Desktop guna menu di atas. */
export const BottomTabs: React.FC<{ current: PageId }> = ({ current }) => (
  <nav
    aria-label="Menu halaman"
    className="lg:hidden fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 rounded-2xl border border-white/15 bg-brand-dark/90 backdrop-blur-md shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
  >
    <ul className="grid grid-cols-5">
      {TABS.map(({ id, href, label, icon: Icon }) => {
        const active = id === current;
        return (
          <li key={id}>
            <a
              href={href}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-1 h-16 px-0.5 text-[10.5px] leading-tight whitespace-nowrap font-semibold text-center transition-colors ${
                active ? 'text-gold' : 'text-white/70 hover:text-white'
              }`}
            >
              <span
                className={`grid place-items-center w-9 h-7 rounded-full transition-colors ${active ? 'bg-gold/15' : ''}`}
              >
                <Icon className="w-5 h-5" aria-hidden />
              </span>
              {label}
            </a>
          </li>
        );
      })}
    </ul>
  </nav>
);
