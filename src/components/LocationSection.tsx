import React from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { CENTRE_LOCATION } from '../data';

export const LocationSection: React.FC = () => (
  <section id="lokasi" className="py-20 md:py-28 bg-cream">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-5 gap-8 items-stretch">
      <div className="lg:col-span-2 flex flex-col">
        <p className="text-sm font-bold uppercase tracking-widest text-gold">Lokasi</p>
        <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight text-brand leading-tight">
          Datang belajar bersama kami
        </h2>
        <div className="mt-6 flex gap-3">
          <MapPin className="w-6 h-6 text-brand shrink-0 mt-0.5" />
          <p className="text-lg text-stone-700">
            <strong className="block text-stone-900">{CENTRE_LOCATION.name}</strong>
            {CENTRE_LOCATION.address}
          </p>
        </div>
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <a
            href={CENTRE_LOCATION.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand hover:bg-brand-dark text-white font-bold px-6 py-3 transition-colors"
          >
            <MapPin className="w-4 h-4" /> Google Maps
          </a>
          <a
            href={CENTRE_LOCATION.wazeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-brand text-brand hover:bg-white font-bold px-6 py-3 transition-colors"
          >
            <Navigation className="w-4 h-4" /> Waze
          </a>
        </div>
      </div>

      <div className="lg:col-span-3 rounded-3xl overflow-hidden border border-stone-200 min-h-[320px] bg-stone-100">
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
  </section>
);
