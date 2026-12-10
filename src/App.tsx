"use client";

import React, { useState } from 'react';
import { StateProvider } from './StateContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Trust } from './components/Trust';
import { Programs } from './components/Programs';
import { ScheduleTable } from './components/ScheduleTable';
import { AboutSection } from './components/AboutSection';
import { InfakSection } from './components/InfakSection';
import { FAQ } from './components/FAQ';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { PaymentSimulator } from './components/PaymentSimulator';
import { FloatingWhatsapp } from './components/FloatingWhatsapp';
import { RegistrationForm } from './components/RegistrationForm';

const AppContent: React.FC = () => {
  // Registration Modal controls
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [preselectedProgId, setPreselectedProgId] = useState('');
  const [preselectedClassId, setPreselectedClassId] = useState('');

  // Handle Navbar and CTA scrolls
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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

  return (
    <div className="islamic-page min-h-screen bg-[#FBF8EF] text-stone-800 selection:bg-amber-200 selection:text-emerald-950 overflow-x-hidden">
      <Navbar 
        onNavigate={handleScrollToSection} 
        onOpenRegister={handleOpenGeneralRegister} 
      />

      <main className="animate-fade-in">
        <Hero 
          onOpenRegister={handleOpenGeneralRegister} 
          onNavigate={handleScrollToSection} 
        />
        <Trust />
        <Programs onSelectProgram={handleSelectProgramFromCard} />
        <ScheduleTable onSelectClass={handleSelectClassFromTable} />
        <AboutSection />
        <InfakSection />
        <FAQ />
        <LocationSection />
      </main>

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
