import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const links = [
  { label: 'Kelas Dibuka', href: '#kelas-dibuka' },
  { label: 'Infak', href: '#infak' },
  { label: 'Daftar Kariah', href: '#daftar' },
  { label: 'Juara Kongsi', href: '#juara' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Jadual Kelas', href: '#jadual' },
  { label: 'Lokasi', href: '#lokasi' },
];

/** Telus di atas hero yang gelap, jadi kaca hijau gelap bila pelawat skrol ke bawah. */
export const Navbar: React.FC<{ showGallery: boolean; showOpenClasses: boolean }> = ({ showGallery, showOpenClasses }) => {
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-2.5 shrink-0">
          <span className="w-10 h-10 rounded-full bg-white overflow-hidden ring-1 ring-white/30">
            <span
              role="img"
              aria-label="Logo DELTA AQ SAR"
              className="block w-full h-full bg-no-repeat bg-[length:250%] bg-[position:50%_27%]"
              style={{ backgroundImage: 'url(/delta-aq-sar-logo.jpeg)' }}
            />
          </span>
          <span className="font-black tracking-tight text-white text-lg leading-none">
            DELTA <span className="text-gold">AQ SAR</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-white/75">
          {links
            .filter((link) => (showGallery || link.href !== '#galeri') && (showOpenClasses || link.href !== '#kelas-dibuka'))
            .map((l) => (
              <a key={l.href} href={l.href} className="hover:text-white transition-colors">
                {l.label}
              </a>
            ))}
        </nav>

        <a
          href="#infak"
          className="inline-flex items-center gap-2 rounded-full border border-white/40 hover:border-gold hover:bg-gold hover:text-brand-dark text-white font-semibold text-sm px-5 py-2.5 transition-colors"
        >
          Infak Bulanan <ArrowRight className="w-4 h-4" aria-hidden />
        </a>
      </div>
    </header>
  );
};
