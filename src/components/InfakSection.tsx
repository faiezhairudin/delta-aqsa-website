import React from 'react';
import { Download, MessageCircle } from 'lucide-react';
import { INFAK_FUNDS, INFAK_QR_RECIPIENT, INFAK_MONTHLY_TARGET, INFAK_TIERS, formatRM, whatsappLink } from '../data';

const monthlyMessage = (amount?: number) =>
  amount
    ? `Assalamualaikum DELTA AQ SAR. Saya nak jadi penyumbang bulanan sebanyak ${formatRM(amount)} sebulan. Boleh kongsi cara infak?`
    : 'Assalamualaikum DELTA AQ SAR. Saya nak jadi penyumbang bulanan. Boleh kongsi cara infak?';

const doneMessage = (fund: string) =>
  `Assalamualaikum DELTA AQ SAR. Saya dah infak ke ${fund}. Boleh rekodkan?`;

export const InfakSection: React.FC = () => {
  return (
    <section id="infak" className="border-t border-white/10 py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-gold">Infak bulanan</p>
          <h2 className="mt-3 text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Pilih jumlah. Infak setiap bulan.
          </h2>
          <p className="mt-4 text-lg text-white/70">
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
                  ? 'bg-gold border-gold text-brand-dark'
                  : 'bg-white/[0.06] backdrop-blur-sm border-white/15 hover:border-gold text-white'
              }`}
            >
              <p className="text-4xl sm:text-5xl font-black tracking-tight">{formatRM(amount)}</p>
              <p className={`mt-1 font-semibold ${amount === 50 ? 'text-brand-dark/70' : 'text-white/60'}`}>sebulan</p>
              <p className={`mt-6 text-sm ${amount === 50 ? 'text-brand-dark/80' : 'text-white/60'}`}>
                {Math.ceil(INFAK_MONTHLY_TARGET / amount).toLocaleString('en-MY')} orang seperti anda cukupkan{' '}
                {formatRM(INFAK_MONTHLY_TARGET)}
              </p>
              <p className={`mt-4 font-bold text-sm ${amount === 50 ? 'text-brand-dark' : 'text-gold'}`}>
                Pilih {formatRM(amount)} →
              </p>
            </a>
          ))}
        </div>

        <div id="tabung" className="mt-16 scroll-mt-24">
          <p className="text-sm font-bold uppercase tracking-widest text-gold">Pilih tabung</p>
          <h3 className="mt-2 text-2xl sm:text-4xl font-black tracking-tight text-white">
            Infak ke mana anda selesa.
          </h3>
          <p className="mt-3 max-w-2xl text-white/70">
            Setiap tabung ada DuitNow QR sendiri. Tekan <strong>Simpan QR</strong>, kemudian import gambar itu dalam
            aplikasi bank atau e-wallet. Semua QR atas nama <strong>{INFAK_QR_RECIPIENT}</strong> (Bank Islam).
          </p>

          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {INFAK_FUNDS.map((fund) => (
              <div
                key={fund.id}
                id={`tabung-${fund.id}`}
                className="rounded-3xl bg-white/[0.06] backdrop-blur-sm border border-white/15 p-4 sm:p-6 flex flex-col"
              >
                <a
                  href={fund.card}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-2xl bg-white p-2"
                  aria-label={`Buka DuitNow QR ${fund.qrName}`}
                >
                  <img
                    src={fund.code}
                    alt={`DuitNow QR ${fund.qrName}, penerima ${INFAK_QR_RECIPIENT}`}
                    loading="lazy"
                    className="w-full aspect-square object-contain"
                  />
                </a>
                <p className="mt-4 font-black text-lg sm:text-xl text-white leading-tight">{fund.label}</p>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-white/60">{fund.qrName}</p>
                <p className="mt-3 text-sm text-white/70 flex-1">{fund.purpose}</p>
                <a
                  href={fund.card}
                  download={`${fund.card.slice(1)}`}
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-gold text-brand-dark font-bold text-sm px-4 py-2.5 hover:bg-[#d9b453]"
                >
                  <Download className="w-4 h-4" /> Simpan QR
                </a>
                <a
                  href={whatsappLink(doneMessage(fund.qrName))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 text-center text-xs sm:text-sm font-semibold text-white/60 hover:text-gold"
                >
                  Dah infak? Beritahu kami
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-3xl bg-white/[0.06] backdrop-blur-sm border border-gold/30 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-gold">Ada soalan atau nak jadi penyumbang bulanan?</p>
            <p className="mt-2 text-white/80 text-lg">
              Infak bulanan dibuat sendiri setiap bulan. WhatsApp kami supaya kami boleh rekodkan anda.
            </p>
          </div>
          <a
            href={whatsappLink(monthlyMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1fb757] text-white font-extrabold px-8 py-4 transition-colors"
          >
            <MessageCircle className="w-5 h-5" /> WhatsApp Kami
          </a>
        </div>
      </div>
    </section>
  );
};
