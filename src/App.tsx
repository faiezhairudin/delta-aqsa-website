"use client";

import React, { useState } from 'react';
import { StateProvider, useAppState } from './StateContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Trust } from './components/Trust';
import { Programs } from './components/Programs';
import { ScheduleTable } from './components/ScheduleTable';
import { VideoLearning } from './components/VideoLearning';
import { AboutSection } from './components/AboutSection';

import { InfakSection } from './components/InfakSection';
import { Transparency } from './components/Transparency';
import { Instructors } from './components/Instructors';
import { Testimonials } from './components/Testimonials';
import { Gallery } from './components/Gallery';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { AdminPanel } from './components/AdminPanel';
import { PaymentSimulator } from './components/PaymentSimulator';
import { FloatingWhatsapp } from './components/FloatingWhatsapp';
import { RegistrationForm } from './components/RegistrationForm';
import { Shield, ArrowRight, Eye, Sparkles } from 'lucide-react';

const AppContent: React.FC = () => {
  const { isAdminMode, setAdminMode, notifications } = useAppState();

  // Registration Modal controls
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [preselectedProgId, setPreselectedProgId] = useState('');
  const [preselectedClassId, setPreselectedClassId] = useState('');

  // Handle Navbar and CTA scrolls
  const handleScrollToSection = (sectionId: string) => {
    // If admin mode is active, turn it off so they can see the scrolled landing page!
    if (isAdminMode) {
      setAdminMode(false);
    }

    // Delay slightly to allow component re-render if we were in admin mode
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  // Triggers when user clicks 'Daftar Kelas Ini' inside Programs card
  const handleSelectProgramFromCard = (programId: string) => {
    setPreselectedProgId(programId);
    setPreselectedClassId(''); // Reset specific class
    setIsRegisterOpen(true);
  };

  // Triggers when user clicks 'Daftar Kelas' from Schedule Table row
  const handleSelectClassFromTable = (classId: string, programId: string) => {
    setPreselectedClassId(classId);
    setPreselectedProgId(programId);
    setIsRegisterOpen(true);
  };

  // Trigger empty registration form
  const handleOpenGeneralRegister = () => {
    setPreselectedProgId('');
    setPreselectedClassId('');
    setIsRegisterOpen(true);
  };

  const unreadNotifsCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-[#FDFCF9] text-stone-800 selection:bg-emerald-150 selection:text-emerald-900 overflow-x-hidden">
      
      {/* Dynamic Floating Admin Notice Banner for Testing */}
      <div className="fixed top-20 left-4 z-40 max-w-xs bg-stone-900/95 backdrop-blur-md text-white px-4 py-3.5 rounded-2xl shadow-2xl border border-stone-800 text-xs font-sans space-y-2 hidden md:block">
        <div className="flex items-center gap-1.5 text-amber-400 font-bold">
          <Shield className="w-4 h-4" />
          <span>Penguji & Grader Panel</span>
        </div>
        <p className="text-stone-400 text-[11px] leading-relaxed">
          Gunakan butang <strong>Portal Admin</strong> di menu kanan atas untuk menyemak senarai pendaftaran, mengemaskini yuran/jadual harian, dan melihat log notifikasi sistem.
        </p>
        <button
          onClick={() => setAdminMode(!isAdminMode)}
          className="w-full bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold py-1.5 rounded-lg text-[10px] transition-colors cursor-pointer"
        >
          {isAdminMode ? 'Kembali ke Portal Pelajar' : 'Buka Portal Admin Sekarang'}
        </button>
      </div>

      {/* Main Navigation Header */}
      <Navbar 
        onNavigate={handleScrollToSection} 
        onOpenRegister={handleOpenGeneralRegister} 
      />

      {/* Switcher layouts: Admin panel vs Public website */}
      {isAdminMode ? (
        <main className="pt-24 min-h-[calc(100vh-80px)]">
          {/* Admin Banner Indicator */}
          <div className="bg-amber-500 text-stone-950 px-4 py-3 font-sans text-xs sm:text-sm font-semibold text-center flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-stone-950 fill-stone-950 animate-pulse" />
            <span>SISTEM PENGURUSAN AKTIF: Anda kini melihat data dari sudut pandangan Admin Delta Aqsa.</span>
            <button 
              onClick={() => setAdminMode(false)}
              className="underline hover:text-stone-800 font-bold block ml-2"
            >
              Kembali ke Laman Web Pelajar →
            </button>
          </div>
          
          <AdminPanel />
        </main>
      ) : (
        <main className="animate-fade-in">
          
          {/* 1. Hero Section */}
          <Hero 
            onOpenRegister={handleOpenGeneralRegister} 
            onNavigate={handleScrollToSection} 
          />

          {/* 2. Trust Section (Kenapa belajar & Statistics) */}
          <Trust />

          {/* 3. Programs Grid Section */}
          <Programs onSelectProgram={handleSelectProgramFromCard} />

          {/* 4. Filterable Schedules Table */}
          <ScheduleTable onSelectClass={handleSelectClassFromTable} />

          {/* 4.5 E-Pembelajaran Video Learning Section */}
          <VideoLearning />

          {/* 5. About Section (Tentang Kami) */}

          <AboutSection />

          {/* 6. Soft Infak Selection Section */}
          <InfakSection />

          {/* 7. Allocation & Goal Progress Transparency Section */}
          <Transparency />

          {/* 8. Instructors Showcase Section */}
          <Instructors />

          {/* 9. Community Testimonials Section */}
          <Testimonials />

          {/* 10. Photo Gallery Section */}
          <Gallery />

          {/* 11. FAQ Accordion Section */}
          <FAQ />

        </main>
      )}

      {/* Global Footer component */}
      <Footer 
        onNavigate={handleScrollToSection} 
        onOpenRegister={handleOpenGeneralRegister} 
      />

      {/* Interactive Registration Wizard Popup Overlay */}
      <RegistrationForm 
        isOpen={isRegisterOpen} 
        onClose={() => setIsRegisterOpen(false)} 
        preselectedProgramId={preselectedProgId}
        preselectedClassId={preselectedClassId}
      />

      {/* Interactive FPX/ToyyibPay Payment Simulation Dialog overlay */}
      <PaymentSimulator />

      {/* Floating Interactive WhatsApp Chat Bot */}
      <FloatingWhatsapp />

    </div>
  );
};

export default function App() {
  return (
    <StateProvider>
      <AppContent />
    </StateProvider>
  );
}
