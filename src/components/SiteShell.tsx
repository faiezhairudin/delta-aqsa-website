'use client';

import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { WhatsappButton } from './WhatsappButton';
import { BottomTabs } from './BottomTabs';
import { useRefCapture } from '../refTracking';
import type { PageId } from '../site';

/** Rangka yang sama untuk setiap halaman: menu atas, tab bawah (telefon), footer dan butang WhatsApp. */
export const SiteShell: React.FC<{ current: PageId; children: React.ReactNode }> = ({ current, children }) => {
  useRefCapture();
  const isHome = current === 'utama';
  return (
    <div className="min-h-screen bg-brand-dark text-white overflow-x-clip pb-24 lg:pb-0">
      <Navbar current={current} />
      {/* Halaman selain utama: seksyen pertama tak perlu garis atas dan jarak besar. */}
      <main className={isHome ? '' : '[&>section:first-child]:border-t-0 [&>section:first-child]:pt-8 md:[&>section:first-child]:pt-12'}>
        {children}
      </main>
      <Footer />
      <WhatsappButton />
      <BottomTabs current={current} />
    </div>
  );
};
