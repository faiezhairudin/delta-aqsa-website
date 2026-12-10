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

export default function App() {
  return (
    <div className="min-h-screen bg-white text-stone-900 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <InfakSection />
        <Gallery />
        <Timetable />
        <LocationSection />
      </main>
      <Footer />
      <WhatsappButton />
    </div>
  );
}
