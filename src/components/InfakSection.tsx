import React, { useState } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import {
  INFAK_BANK,
  INFAK_QR,
  INFAK_QR_RECIPIENT,
  INFAK_MONTHLY_TARGET,
  INFAK_TIERS,
  formatRM,
  hasBankDetails,
  whatsappLink,
} from '../data';

const monthlyMessage = (amount?: number) =>
  amount
    ? `Assalamualaikum DELTA AQ SAR. Saya nak jadi penyumbang bulanan sebanyak ${formatRM(amount)} sebulan. Boleh kongsi cara infak?`
    : 'Assalamualaikum DELTA AQ SAR. Saya nak jadi penyumbang bulanan. Boleh kongsi cara infak?';

export const InfakSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const bankReady = hasBankDetails();

  const copyAccount = async () => {
    try {
      await navigator.clipboard.writeText(INFAK_BANK.accountNumber.replace(/\s/g, ''));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard tidak dibenarkan: abaikan */
    }
  };

  return (
    <section id="infak" className="bg-cream py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-gold">Infak bulanan</p>
          <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight text-brand leading-tight">
            Pilih jumlah. Infak setiap bulan.
          </h2>
          <p className="mt-4 text-lg text-stone-600">
            Sedikit tapi berterusan. Setiap ringgit membayar guru yang mengajar dan menerangi surau tempat anak-anak
            belajar.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {INFAK_TIERS.map((amount) => (
            <a
              key={amount}
              href={whatsappLink(monthlyMessage(amount))}
              target="_blank"
              rel="noopener noreferrer"
              className={`group rounded-3xl p-6 sm:p-8 border-2 transition-all hover:-translate-y-1 ${
                amount === 50
                  ? 'bg-brand border-brand text-white'
                  : 'bg-white border-stone-200 hover:border-brand text-stone-900'
              }`}
            >
              <p className="text-4xl sm:text-5xl font-black tracking-tight">{formatRM(amount)}</p>
              <p className={`mt-1 font-semibold ${amount === 50 ? 'text-white/70' : 'text-stone-500'}`}>sebulan</p>
              <p className={`mt-6 text-sm ${amount === 50 ? 'text-white/80' : 'text-stone-500'}`}>
                {Math.ceil(INFAK_MONTHLY_TARGET / amount).toLocaleString('en-MY')} orang seperti anda cukupkan{' '}
                {formatRM(INFAK_MONTHLY_TARGET)}
              </p>
              <p className={`mt-4 font-bold text-sm ${amount === 50 ? 'text-gold' : 'text-brand'}`}>
                Pilih {formatRM(amount)} →
              </p>
            </a>
          ))}
        </div>

        <div className="mt-6 grid lg:grid-cols-2 gap-4">
          <div className="rounded-3xl bg-white border border-stone-200 p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-widest text-stone-500">
              {INFAK_QR ? 'Imbas DuitNow QR untuk infak terus' : 'Akaun bank'}
            </p>
            {INFAK_QR && (
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-5">
                <img
                  src={INFAK_QR}
                  alt={`DuitNow QR infak, penerima ${INFAK_QR_RECIPIENT}`}
                  className="w-52 h-52 object-contain rounded-2xl border border-stone-200 bg-white"
                />
                <div className="space-y-3">
                  <p className="text-sm text-stone-500">Nama penerima</p>
                  <p className="font-black text-xl text-brand -mt-2">{INFAK_QR_RECIPIENT}</p>
                  <a
                    href={INFAK_QR}
                    download="qr-infak-delta-aq-sar.png"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-brand text-brand font-bold text-sm px-5 py-2.5 hover:bg-cream"
                  >
                    Simpan QR
                  </a>
                </div>
              </div>
            )}
            {bankReady ? (
              <div className="mt-4 space-y-1">
                <p className="font-bold text-lg">{INFAK_BANK.bankName}</p>
                <p className="text-stone-600">{INFAK_BANK.accountName}</p>
                <div className="flex items-center gap-3 pt-2">
                  <p className="text-2xl sm:text-3xl font-black tracking-wide text-brand">{INFAK_BANK.accountNumber}</p>
                  <button
                    onClick={copyAccount}
                    className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 px-3 py-1.5 text-sm font-semibold hover:border-brand"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Disalin' : 'Salin'}
                  </button>
                </div>
                <p className="pt-3 text-sm text-stone-500">
                  Tetapkan pemindahan berulang (standing instruction) setiap bulan di aplikasi bank anda.
                </p>
              </div>
            ) : INFAK_QR ? (
              <p className="mt-4 text-stone-600">
                Imbas atau simpan QR, kemudian import dalam aplikasi bank atau e-wallet. Semak nama penerima sebelum
                sahkan. Infak bulanan dibuat sendiri setiap bulan. Selepas infak, WhatsApp kami supaya kami boleh
                rekodkan anda sebagai penyumbang bulanan.
              </p>
            ) : (
              <p className="mt-4 text-stone-600 text-lg">
                Butiran akaun bank akan dikongsi melalui WhatsApp. Tekan butang WhatsApp dan kami akan balas.
              </p>
            )}
          </div>

          <div className="rounded-3xl bg-brand-dark text-white p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-gold">Ada soalan atau nak infak sekali?</p>
              <p className="mt-3 text-white/80 text-lg">
                Infak sekali juga dialu-alukan. Mesej kami terus di WhatsApp.
              </p>
            </div>
            <a
              href={whatsappLink(monthlyMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb757] text-white font-extrabold px-8 py-4 transition-colors"
            >
              <MessageCircle className="w-5 h-5" /> WhatsApp Kami
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
