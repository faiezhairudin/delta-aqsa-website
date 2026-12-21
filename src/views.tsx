'use client';

/**
 * Setiap halaman laman. Laman utama ringkas (hero, galeri, infak, hubungi);
 * jadual, kelas dibuka, daftar kariah dan juara kongsi ada halaman sendiri supaya senang dikongsi.
 */
import React from 'react';
import { CalendarDays, MessageCircle, Sparkles } from 'lucide-react';
import { SiteShell } from './components/SiteShell';
import { Hero } from './components/Hero';
import { WaktuSolat } from './components/WaktuSolat';
import { InfakSection } from './components/InfakSection';
import { Gallery } from './components/Gallery';
import { Timetable } from './components/Timetable';
import { LocationSection } from './components/LocationSection';
import { Pengumuman } from './components/Pengumuman';
import { DaftarKariah } from './components/DaftarKariah';
import { JuaraKongsi } from './components/JuaraKongsi';
import { KelasDibuka } from './components/KelasDibuka';
import { Kiblat } from './components/Kiblat';
import { SiaranSurau } from './components/SiaranSurau';
import type { Broadcast } from './siaran';
import { whatsappLink } from './data';
import type { ClassItem, Subject } from './data';
import type { Announcement, LeaderRow } from './kariah';
import type { Photo } from './galeri';
import type { OpenClass } from './kelasDibuka';

export function HomeView({
  classes,
  announcements,
  photos,
}: {
  classes: ClassItem[];
  announcements: Announcement[];
  photos: Photo[];
}) {
  return (
    <SiteShell current="utama">
      <Hero classes={classes} />
      <WaktuSolat />
      <Gallery photos={photos} />
      <Pengumuman items={announcements} />
      <InfakSection />
      <LocationSection />
    </SiteShell>
  );
}

export function InfakView({ announcements }: { announcements: Announcement[] }) {
  return (
    <SiteShell current="infak">
      <InfakSection />
      <Pengumuman items={announcements} />
    </SiteShell>
  );
}

export function JadualView({ subjects, classes }: { subjects: Subject[]; classes: ClassItem[] }) {
  return (
    <SiteShell current="jadual">
      <Timetable subjects={subjects} classes={classes} />
    </SiteShell>
  );
}

export function KelasDibukaView({ items }: { items: OpenClass[] }) {
  return (
    <SiteShell current="kelas-dibuka">
      {items.length > 0 ? (
        <KelasDibuka items={items} />
      ) : (
        <section className="py-14 md:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gold">
              <Sparkles className="w-4 h-4" /> Kemasukan
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl font-black tracking-tight">Kelas masih dibuka</h1>
            <p className="mt-4 text-lg text-white/75">
              Buat masa ini tiada kelas baru yang dibuka. Lihat jadual kelas sedia ada, atau WhatsApp admin untuk masuk
              senarai menunggu.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/jadual"
                className="inline-flex items-center gap-2 rounded-full bg-gold hover:bg-[#d9b453] text-brand-dark font-bold px-6 py-3 transition-colors"
              >
                <CalendarDays className="w-4 h-4" aria-hidden /> Lihat jadual kelas
              </a>
              <a
                href={whatsappLink('Assalamualaikum DELTA AQ SAR. Saya nak tanya tentang kelas yang akan dibuka.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 hover:border-gold hover:text-gold font-bold px-6 py-3 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden /> WhatsApp admin
              </a>
            </div>
          </div>
        </section>
      )}
    </SiteShell>
  );
}

export function DaftarView() {
  return (
    <SiteShell current="daftar">
      <DaftarKariah />
    </SiteShell>
  );
}

export function JuaraView({ leaderboard }: { leaderboard: LeaderRow[] }) {
  return (
    <SiteShell current="juara">
      <JuaraKongsi initial={leaderboard} />
    </SiteShell>
  );
}

export function KiblatView() {
  return (
    <SiteShell current="kiblat">
      <Kiblat />
    </SiteShell>
  );
}

export function SurauView(props: {
  broadcast: Broadcast | null;
  serverNow: string;
  subjects: Subject[];
  classes: ClassItem[];
  announcements: Announcement[];
}) {
  return (
    <SiteShell current="surau">
      <SiaranSurau {...props} />
    </SiteShell>
  );
}

export function WaktuSolatView() {
  return (
    <SiteShell current="waktu-solat">
      <WaktuSolat asPage />
    </SiteShell>
  );
}
