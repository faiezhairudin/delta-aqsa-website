import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PAGES, type PageId } from '../site';

/** Telus di atas hero yang gelap, jadi kaca hijau gelap bila pelawat skrol ke bawah. */
export const Navbar: React.FC<{ current: PageId }> = ({ current }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled ? 'bg-brand-dark/90 backdrop-blur-md border-b border-white/10' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 md:h-20 flex items-center gap-2.5 sm:gap-4">
        <a href="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <span className="w-10 h-10 rounded-full bg-white overflow-hidden ring-1 ring-white/30">
            <span
              role="img"
              aria-label="Logo DELTA AQ SAR"
              className="block w-full h-full bg-no-repeat bg-[length:250%] bg-[position:50%_27%]"
              style={{ backgroundImage: 'url(/delta-aq-sar-logo-kecil.webp)' }}
            />
          </span>
          <span className="font-black tracking-tight text-white text-base sm:text-lg leading-none">
            DELTA <span className="text-gold">AQ SAR</span>
          </span>
        </a>
        {/* Laman ini dikongsi dengan Surau Ar-Rawdhah: logo surau buka halaman siaran kuliah. */}
        <a
          href="/surau"
          aria-label="Surau Ar-Rawdhah: siaran kuliah live dan rakaman"
          aria-current={current === 'surau' ? 'page' : undefined}
          className={`-ml-1 sm:ml-0 mr-auto shrink-0 flex items-center rounded-full bg-white px-2 sm:px-2.5 h-9 sm:h-10 ring-2 transition-shadow ${
            current === 'surau' ? 'ring-gold' : 'ring-white/20 hover:ring-gold'
          }`}
        >
          <img src="/surau-ar-rawdhah-logo.webp" alt="Surau Ar-Rawdhah" className="h-7 sm:h-8 w-auto" />
        </a>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-white/75">
          {PAGES.filter((p) => p.id !== 'infak').map((p) => (
            <a
              key={p.id}
              href={p.href}
              aria-current={p.id === current ? 'page' : undefined}
              className={`transition-colors ${p.id === current ? 'text-gold' : 'hover:text-white'}`}
            >
              {p.label}
            </a>
          ))}
          <a href="/#hubungi" className="hover:text-white transition-colors">
            Hubungi
          </a>
        </nav>

        <a
          href="/infak"
          aria-current={current === 'infak' ? 'page' : undefined}
          className={`shrink-0 inline-flex items-center gap-1.5 sm:gap-2 rounded-full border font-semibold text-sm px-3.5 sm:px-5 py-2.5 transition-colors ${
            current === 'infak'
              ? 'bg-gold border-gold text-brand-dark'
              : 'border-white/40 hover:border-gold hover:bg-gold hover:text-brand-dark text-white'
          }`}
        >
          <span>Infak<span className="hidden sm:inline"> Bulanan</span></span> <ArrowRight className="w-4 h-4" aria-hidden />
        </a>
      </div>
    </header>
  );
};
