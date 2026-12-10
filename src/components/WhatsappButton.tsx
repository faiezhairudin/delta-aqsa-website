import React from 'react';
import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../data';

export const WhatsappButton: React.FC = () => (
  <a
    href={whatsappLink('Assalamualaikum DELTA AQ SAR.')}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="WhatsApp DELTA AQ SAR"
    className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1fb757] text-white flex items-center justify-center shadow-xl transition-colors"
  >
    <MessageCircle className="w-7 h-7" />
  </a>
);
