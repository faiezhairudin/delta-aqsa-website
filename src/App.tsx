"use client";

import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InfakSection } from './components/InfakSection';
import { Gallery } from './components/Gallery';
import { Timetable } from './components/Timetable';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { WhatsappButton } from './components/WhatsappButton';
import { Pengumuman } from './components/Pengumuman';
import { DaftarKariah } from './components/DaftarKariah';
import { JuaraKongsi } from './components/JuaraKongsi';
import { KelasDibuka } from './components/KelasDibuka';
import { useRefCapture } from './refTracking';
import type { ClassItem, Subject } from './data';
import type { Announcement, LeaderRow } from './kariah';
import type { Photo } from './galeri';
import type { OpenClass } from './kelasDibuka';

export default function App({
  subjects,
  classes,
  announcements,
  leaderboard,
  photos,
  openClasses,
}: {
  subjects: Subject[];
  classes: ClassItem[];
  announcements: Announcement[];
  leaderboard: LeaderRow[];
  photos: Photo[];
  openClasses: OpenClass[];
}) {
  useRefCapture();
  return (
    <div className="min-h-screen bg-brand-dark text-white overflow-x-clip">
      <Navbar showGallery={photos.length > 0} showOpenClasses={openClasses.length > 0} />
      <main>
        <Hero classes={classes} />
        <KelasDibuka items={openClasses} />
        <Pengumuman items={announcements} />
        <InfakSection />
        <DaftarKariah />
        <JuaraKongsi initial={leaderboard} />
        <Gallery photos={photos} />
        <Timetable subjects={subjects} classes={classes} />
        <LocationSection />
      </main>
      <Footer />
      <WhatsappButton />
    </div>
  );
}
