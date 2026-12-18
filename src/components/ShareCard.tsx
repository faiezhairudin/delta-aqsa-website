import React, { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, Share2 } from 'lucide-react';
import { shareMessage, shareUrl } from '../kariah';

/** Pautan kongsi peribadi + butang WhatsApp / salin / kongsi. */
export const ShareCard: React.FC<{ code: string; compact?: boolean }> = ({ code, compact }) => {
  const [origin, setOrigin] = useState('');
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  useEffect(() => {
    setOrigin(window.location.origin);
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const url = shareUrl(origin, code);
  const text = shareMessage(url);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Salin pautan ini:', url);
    }
  };

  return (
    <div className={compact ? '' : 'rounded-2xl bg-white/[0.06] border border-white/15 p-4 text-left'}>
      <p className="text-sm font-semibold text-white/60">Pautan kongsi anda</p>
      <p className="mt-1 font-mono text-sm break-all text-gold font-bold">{url}</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <a
          href={`https://wa.me/?text=${encodeURIComponent(text)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] text-white font-extrabold px-5 py-3"
        >
          <MessageCircle className="w-5 h-5" /> Kongsi di WhatsApp
        </a>
        {canShare ? (
          <button
            type="button"
            onClick={() => navigator.share({ text: shareMessage(''), url }).catch(() => {})}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold hover:bg-[#d9b453] text-brand-dark font-extrabold px-5 py-3"
          >
            <Share2 className="w-5 h-5" /> Kongsi lain
          </button>
        ) : (
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold hover:bg-[#d9b453] text-brand-dark font-extrabold px-5 py-3"
          >
            {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />} {copied ? 'Disalin' : 'Salin pautan'}
          </button>
        )}
      </div>
    </div>
  );
};
