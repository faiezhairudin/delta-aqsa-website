import React from 'react';
import { Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { CENTRE_EMAIL, CENTRE_LOCATION, CENTRE_PHONE, whatsappLink } from '../data';

const contacts = [
  { icon: Phone, label: 'Telefon', value: CENTRE_PHONE.display, href: `tel:${CENTRE_PHONE.tel}`, external: false },
  { icon: MessageCircle, label: 'WhatsApp', value: CENTRE_PHONE.display, href: whatsappLink(), external: true },
  { icon: Mail, label: 'E-mel', value: CENTRE_EMAIL, href: `mailto:${CENTRE_EMAIL}`, external: false },
];

/** Hubungi kami: telefon, WhatsApp, e-mel, alamat dan peta. */
export const LocationSection: React.FC = () => (
  <section id="hubungi" className="border-t border-white/10 py-20 md:py-28 scroll-mt-20">
    <span id="lokasi" className="block -translate-y-20" aria-hidden />
    <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-5 gap-8 items-stretch">
      <div className="lg:col-span-2 flex flex-col">
        <p className="text-sm font-bold uppercase tracking-widest text-gold">Hubungi kami</p>
        <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
          Datang belajar bersama kami
        </h2>

        <ul className="mt-6 space-y-2">
          {contacts.map(({ icon: Icon, label, value, href, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] hover:border-gold/60 px-4 py-3 transition-colors"
              >
                <span className="grid place-items-center w-10 h-10 rounded-full bg-gold/15 text-gold shrink-0">
                  <Icon className="w-5 h-5" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-white/55">{label}</span>
                  <span className="block font-bold text-white truncate">{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex gap-3">
          <MapPin className="w-6 h-6 text-gold shrink-0 mt-0.5" />
          <p className="text-white/80">
            <strong className="block text-white">{CENTRE_LOCATION.name}</strong>
            {CENTRE_LOCATION.address}
          </p>
        </div>
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <a
            href={CENTRE_LOCATION.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold hover:bg-[#d9b453] text-brand-dark font-bold px-6 py-3 transition-colors"
          >
            <MapPin className="w-4 h-4" /> Google Maps
          </a>
          <a
            href={CENTRE_LOCATION.wazeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/40 text-white hover:border-gold hover:text-gold font-bold px-6 py-3 transition-colors"
          >
            <Navigation className="w-4 h-4" /> Waze
          </a>
        </div>
      </div>

      <div className="lg:col-span-3 rounded-3xl overflow-hidden border border-white/15 min-h-[320px] bg-white/5">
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
