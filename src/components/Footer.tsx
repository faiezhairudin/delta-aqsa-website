import React from 'react';
import { CENTRE_EMAIL, CENTRE_LOCATION, CENTRE_PHONE, whatsappLink } from '../data';

export const Footer: React.FC = () => (
  <footer className="border-t border-white/10 text-white/70">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid md:grid-cols-3 gap-10">
      <div>
        <div className="inline-block rounded-2xl bg-white p-2">
          <img src="/delta-aq-sar-logo-kecil.webp" alt="Logo DELTA AQ SAR" className="w-28 h-auto" />
        </div>
        <p className="mt-4 text-sm">Pusat Pengajian Al-Quran. Membina jiwa berpandukan wahyu.</p>
      </div>

      <div className="space-y-2 text-sm">
        <p className="font-bold uppercase tracking-widest text-gold text-xs">Hubungi</p>
        <a href={`tel:${CENTRE_PHONE.tel}`} className="block text-2xl font-black text-white hover:text-gold">
          {CENTRE_PHONE.display}
        </a>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="block hover:text-white">
          WhatsApp
        </a>
        <a href={`mailto:${CENTRE_EMAIL}`} className="block hover:text-white">
          {CENTRE_EMAIL}
        </a>
        <a href={CENTRE_LOCATION.mapsUrl} target="_blank" rel="noopener noreferrer" className="block hover:text-white">
          {CENTRE_LOCATION.address}
        </a>
      </div>

      <div className="space-y-3">
        <p className="font-bold uppercase tracking-widest text-gold text-xs">Sokong kami</p>
        <p className="text-sm">Infak bulanan anda memastikan kelas Al-Quran terus berjalan.</p>
        <a
          href="/infak"
          className="inline-block rounded-full bg-gold hover:bg-[#b58d2c] text-brand-dark font-extrabold px-6 py-3 transition-colors"
        >
          Infak Bulanan
        </a>
      </div>
    </div>
    <div className="border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-3 text-xs text-white/50">
        <p>© {new Date().getFullYear()} DELTA AQ SAR. Pusat Pengajian Al-Quran, Shah Alam.</p>
        <div className="flex items-center gap-4">
          <a href="/juara" className="hover:text-white underline-offset-4 hover:underline">
            Juara Kongsi
          </a>
          <a href="/admin" rel="nofollow" className="hover:text-white underline-offset-4 hover:underline">
            Log masuk admin
          </a>
        </div>
      </div>
    </div>
  </footer>
);
