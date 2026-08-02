import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItem {
  q: string;
  a: string;
}

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqData: FAQItem[] = [
    {
      q: 'Saya langsung tidak pandai membaca, adakah saya boleh mendaftar?',
      a: 'Sangat boleh! Di DELTA AQSA, kami mempunyai Kelas Asas Al-Quran yang dibimbing dari peringkat mengenal huruf tunggal hijaiyah (kaedah Iqra 1). Guru kami terlatih khusus untuk mendidik dengan sabar tanpa mengira had umur.'
    },
    {
      q: 'Adakah terdapat kelas khusus untuk golongan dewasa?',
      a: 'Ya, kami menyediakan kelas khas untuk dewasa (lelaki dan wanita berasingan) dijalankan pada waktu malam hari bekerja atau hujung minggu agar tidak mengganggu rutin pekerjaan anda.'
    },
    {
      q: 'Berapakah yuran bulanan bagi setiap kelas?',
      a: 'Yuran adalah berpatutan di antara RM70 ke RM90 sebulan bergantung kepada pakej program yang dipilih. Yuran ini disalurkan terus bagi membiayai elaun guru, utiliti bilik darjah berhawa dingin serta percetakan modul.'
    },
    {
      q: 'Bolehkah saya mencuba satu sesi (trial class) terlebih dahulu?',
      a: 'Boleh! Kami mengalu-alukan sesi penilaian (placement test) dan tasmik percubaan secara percuma. Anda boleh berbincang dengan ustaz/ustazah kami untuk menyemak keserasian sebelum melakukan bayaran.'
    },
    {
      q: 'Berapakah had bilangan pelajar bagi setiap kelas?',
      a: 'Bagi mengekalkan tumpuan berfokus, kami mengehadkan maksimum 10 hingga 15 orang pelajar sahaja bagi setiap guru. Ini memastikan sesi membaca (tasmik individu) berjalan lancar.'
    },
    {
      q: 'Bagaimanakah cara memilih tahap pengajian yang sesuai untuk saya atau anak?',
      a: 'Jangan risau, semasa pendaftaran dilakukan, ustaz penyelarasan kami akan menghubungi anda melalui WhatsApp untuk membuat panggilan video ringkas (3-5 minit) bagi menilai tahap kefasihan semasa anda.'
    },
    {
      q: 'Adakah kelas dijalankan secara fizikal di premis atau secara dalam talian (online)?',
      a: 'DELTA AQSA memfokuskan pengajian secara fizikal di pusat pembelajaran kami yang selesa. Walau bagaimanapun, kami turut menyediakan alternatif kelas online (Premium One-to-One) bagi pelajar dewasa yang memerlukan pembelajaran fleksibel.'
    },
    {
      q: 'Bagaimanakah wang infak disalurkan dan diuruskan?',
      a: 'Semua dana infak dilaporkan secara telus. Ia dibahagikan bagi menampung elaun saguhati tenaga pengajar, penyelenggaraan bangunan/fasiliti, pembayaran elektrik air, taja yuran pelajar asnaf, serta bahan rujukan Al-Quran percuma.'
    },
    {
      q: 'Bolehkah saya membuat infak bulanan secara tetap?',
      a: 'Ya, anda boleh mendaftar di bawah Sahabat DELTA AQSA untuk potongan bulanan serendah RM10, RM30, RM50 atau RM100. Pilihan ini boleh ditetapkan terus di seksyen Infak laman web ini.'
    }
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-[#FCFAF4]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12 space-y-4">
          <span className="islamic-kicker text-xs font-bold text-emerald-900 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full border border-amber-700/20 inline-flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-emerald-900" />
            <span>Soalan Lazim</span>
          </span>
          <h2 id="faq-title" className="text-3xl font-serif font-bold text-slate-900 leading-tight">
            Sering Ditanya (FAQ)
          </h2>
          <p className="text-slate-600 font-sans text-sm sm:text-base">
            Dapatkan jawapan pantas bagi soalan-soalan yang kerap diajukan oleh calon pelajar, ibu bapa, serta para penyumbang budiman kami.
          </p>
        </div>

        {/* Accordions Stack */}
        <div className="space-y-3">
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                id={`faq-item-${idx}`}
                className={`border rounded-2xl transition-all duration-350 overflow-hidden ${
                  isOpen 
                    ? 'border-amber-700/40 bg-[#F7F2E6] shadow-sm' 
                    : 'border-stone-200/40 bg-white hover:border-emerald-900/10'
                }`}
              >
                {/* Trigger Button */}
                <button
                  id={`btn-faq-trigger-${idx}`}
                  onClick={() => handleToggle(idx)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none focus:ring-1 focus:ring-emerald-900/20 cursor-pointer"
                >
                  <span className="font-serif font-bold text-slate-850 text-sm sm:text-base leading-snug">
                    {item.q}
                  </span>
                  <span className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                    isOpen ? 'bg-emerald-900 text-white' : 'bg-[#FAF9F5] text-stone-500 border border-stone-200/30'
                  }`}>
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {/* Collapsible Content */}
                {isOpen && (
                  <div 
                    id={`faq-content-${idx}`}
                    className="p-5 sm:p-6 pt-0 border-t border-stone-200/20 text-slate-650 text-xs sm:text-sm leading-relaxed font-sans animate-in slide-in-from-top-3 duration-200"
                  >
                    {item.a}
                  </div>
                )}

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
