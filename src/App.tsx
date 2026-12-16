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
import { useRefCapture } from './refTracking';
import type { ClassItem, Subject } from './data';
import type { Announcement, LeaderRow } from './kariah';

export default function App({
  subjects,
  classes,
  announcements,
  leaderboard,
}: {
  subjects: Subject[];
  classes: ClassItem[];
  announcements: Announcement[];
  leaderboard: LeaderRow[];
}) {
  useRefCapture();
  return (
    <div className="min-h-screen bg-white text-stone-900 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Pengumuman items={announcements} />
        <InfakSection />
        <DaftarKariah />
        <JuaraKongsi initial={leaderboard} />
        <Gallery />
        <Timetable subjects={subjects} classes={classes} />
        <LocationSection />
      </main>
      <Footer />
      <WhatsappButton />
    </div>
  );
}
