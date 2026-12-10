import React from 'react';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';
import { CENTRE_LOCATION } from '../data';

export const LocationSection: React.FC = () => {
  return (
    <section id="lokasi" className="py-20 bg-[#FAF9F5] border-t border-stone-200/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-700">Lokasi Kami</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 leading-tight">
            Datang Belajar Bersama Kami
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Kelas fizikal diadakan di pusat kami di Kampung Jalan Kebun, Shah Alam.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 flex flex-col gap-6 shadow-sm">
            <div className="flex gap-3">
              <MapPin className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-900 block">{CENTRE_LOCATION.name}</span>
                <span className="text-slate-600 text-sm leading-relaxed">{CENTRE_LOCATION.address}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 mt-auto">
              <a
                href={CENTRE_LOCATION.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-sm px-5 py-3 transition-colors"
              >
                <ExternalLink className="w-4 h-4" /> Buka di Google Maps
              </a>
              <a
                href={CENTRE_LOCATION.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-800 text-emerald-900 hover:bg-emerald-50 font-semibold text-sm px-5 py-3 transition-colors"
              >
                <Navigation className="w-4 h-4" /> Navigasi dengan Waze
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-stone-200 shadow-sm min-h-[320px] bg-stone-100">
            <iframe
              title={`Peta lokasi ${CENTRE_LOCATION.name}`}
              src={CENTRE_LOCATION.embedUrl}
              className="w-full h-full min-h-[320px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
};
