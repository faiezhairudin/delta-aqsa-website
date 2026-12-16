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
import type { ClassItem, Subject } from './data';

export default function App({ subjects, classes }: { subjects: Subject[]; classes: ClassItem[] }) {
  return (
    <div className="min-h-screen bg-white text-stone-900 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <InfakSection />
        <Gallery />
        <Timetable subjects={subjects} classes={classes} />
        <LocationSection />
      </main>
      <Footer />
      <WhatsappButton />
    </div>
  );
}
