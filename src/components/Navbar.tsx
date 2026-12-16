import React from 'react';

const links = [
  { label: 'Infak', href: '#infak' },
  { label: 'Daftar Kariah', href: '#daftar' },
  { label: 'Juara Kongsi', href: '#juara' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Jadual Kelas', href: '#jadual' },
  { label: 'Lokasi', href: '#lokasi' },
];

export const Navbar: React.FC<{ showGallery: boolean }> = ({ showGallery }) => (
  <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-stone-200">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
      <a href="#" className="flex items-center gap-2.5 shrink-0">
        <img src="/delta-aq-sar-logo.jpeg" alt="Logo DELTA AQ SAR" className="w-10 h-10 object-contain" />
        <span className="font-black tracking-tight text-brand text-lg leading-none">
          DELTA <span className="text-gold">AQ SAR</span>
        </span>
      </a>

      <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-stone-600">
        {links.filter((link) => showGallery || link.href !== '#galeri').map((l) => (
          <a key={l.href} href={l.href} className="hover:text-brand transition-colors">
            {l.label}
          </a>
        ))}
      </nav>

      <a
        href="#infak"
        className="rounded-full bg-gold hover:bg-[#b58d2c] text-brand-dark font-bold text-sm px-5 py-2.5 transition-colors"
      >
        Infak Bulanan
      </a>
    </div>
  </header>
);
