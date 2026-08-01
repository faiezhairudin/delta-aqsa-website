import React, { useState } from 'react';
import { useAppState } from '../StateContext';
import { Heart, Coins, CalendarDays, Box, HelpCircle } from 'lucide-react';

export const InfakSection: React.FC = () => {
  const { triggerPayment } = useAppState();
  
  // Tab control state
  const [activeTab, setActiveTab] = useState<'sekali' | 'bulanan' | 'taja'>('sekali');

  // Input states for each category
  const [amountSekali, setAmountSekali] = useState<number>(30);
  const [customAmountSekali, setCustomAmountSekali] = useState('');
  const [nameSekali, setNameSekali] = useState('');

  const [amountBulanan, setAmountBulanan] = useState<number>(30);
  const [customAmountBulanan, setCustomAmountBulanan] = useState('');
  const [nameBulanan, setNameBulanan] = useState('');

  const [tajaOption, setTajaOption] = useState<string>('bahan');
  const [tajaName, setTajaName] = useState('');

  // Values and titles of sponsorship options
  const sponsorshipItems: Record<string, { label: string; cost: number; desc: string }> = {
    bahan: { label: 'Taja bahan pembelajaran Al-Quran', cost: 25, desc: 'Menaja 1 set buku tajwid dan naskhah Al-Quran tajwid berwarna untuk seorang pelajar.' },
    kerusi: { label: 'Taja seunit kerusi dan meja pelajar', cost: 120, desc: 'Membekalkan sepasang meja dan kerusi kuliah yang selesa untuk keselesaan tulang belakang.' },
    utiliti: { label: 'Taja utiliti bulanan kelas', cost: 150, desc: 'Menyokong bil elektrik, penapis air, air-cond dan internet agar iklim kelas sentiasa tenang.' },
    pelajar: { label: 'Taja yuran penuh seorang pelajar asnaf', cost: 80, desc: 'Menaja pengajian bulanan Al-Quran secara percuma untuk anak yatim atau keluarga asnaf.' },
    penambahbaikan: { label: 'Taja penambahbaikan ruang fizikal kelas', cost: 300, desc: 'Menaja penyelenggaraan karpet, cat dinding anti-bakteria, serta hiasan kaligrafi.' },
  };

  const handleInfakSekaliSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalAmount = customAmountSekali ? parseFloat(customAmountSekali) : amountSekali;
    if (isNaN(finalAmount) || finalAmount <= 0) return;

    triggerPayment({
      type: 'infak',
      amount: finalAmount,
      itemName: 'Infak Sekali - DELTA AQSA',
      payloadId: 'infak-once',
      metadata: {
        name: nameSekali || 'Hamba Allah',
        type: 'Sekali',
        target: 'Infak Sekali'
      }
    });
  };

  const handleInfakBulananSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalAmount = customAmountBulanan ? parseFloat(customAmountBulanan) : amountBulanan;
    if (isNaN(finalAmount) || finalAmount <= 0) return;

    triggerPayment({
      type: 'infak',
      amount: finalAmount,
      itemName: 'Infak Bulanan (Sahabat DELTA AQSA)',
      payloadId: 'infak-monthly',
      metadata: {
        name: nameBulanan || 'Sahabat DELTA AQSA',
        type: 'Bulanan',
        target: 'Sahabat DELTA AQSA'
      }
    });
  };

  const handleTajaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedItem = sponsorshipItems[tajaOption];
    if (!selectedItem) return;

    triggerPayment({
      type: 'infak',
      amount: selectedItem.cost,
      itemName: `Tajaan: ${selectedItem.label}`,
      payloadId: `infak-taja-${tajaOption}`,
      metadata: {
        name: tajaName || 'Hamba Allah (Penaung)',
        type: 'Taja',
        target: selectedItem.label
      }
    });
  };

  return (
    <section id="infak" className="py-20 bg-[#FAF9F5] border-t border-b border-stone-200/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="text-xs font-bold text-amber-600 uppercase tracking-widest bg-amber-50 px-3.5 py-1.5 rounded-full border border-amber-900/10 flex items-center justify-center gap-1.5 w-max mx-auto">
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>Pelaburan Akhirat & Jariah</span>
          </span>
          <h2 id="infak-title" className="text-3xl md:text-4xl font-serif font-bold text-slate-900 leading-tight">
            Bersama Menghidupkan Sebuah Pusat Ilmu
          </h2>
          <p className="text-slate-600 font-sans max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Setiap kelas yang berjalan memerlukan ruang yang selesa, tenaga pengajar, bahan pembelajaran, utiliti dan pengurusan yang konsisten. Sokongan anda membantu DELTA AQSA terus membuka ruang pembelajaran Al-Quran kepada lebih ramai masyarakat.
          </p>
        </div>

        {/* Infak Tabs Selector Card */}
        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-sm border border-stone-200/40 overflow-hidden">
          
          {/* Tabs header */}
          <div className="grid grid-cols-3 bg-stone-50 border-b border-stone-100 text-center text-xs sm:text-sm font-bold text-stone-500 font-sans">
            <button
              id="tab-infak-sekali"
              onClick={() => setActiveTab('sekali')}
              className={`py-4 flex items-center justify-center gap-1.5 border-b-2 transition-all cursor-pointer ${
                activeTab === 'sekali' 
                  ? 'border-emerald-900 text-emerald-900 bg-white' 
                  : 'border-transparent hover:text-stone-700'
              }`}
            >
              <Coins className="w-4.5 h-4.5" />
              <span>Infak Sekali</span>
            </button>

            <button
              id="tab-sahabat-aqsa"
              onClick={() => setActiveTab('bulanan')}
              className={`py-4 flex items-center justify-center gap-1.5 border-b-2 transition-all cursor-pointer ${
                activeTab === 'bulanan' 
                  ? 'border-emerald-900 text-emerald-900 bg-white' 
                  : 'border-transparent hover:text-stone-700'
              }`}
            >
              <CalendarDays className="w-4.5 h-4.5" />
              <span>Sahabat AQSA</span>
            </button>

            <button
              id="tab-taja-keperluan"
              onClick={() => setActiveTab('taja')}
              className={`py-4 flex items-center justify-center gap-1.5 border-b-2 transition-all cursor-pointer ${
                activeTab === 'taja' 
                  ? 'border-emerald-900 text-emerald-900 bg-white' 
                  : 'border-transparent hover:text-stone-700'
              }`}
            >
              <Box className="w-4.5 h-4.5" />
              <span>Taja Keperluan</span>
            </button>
          </div>

          {/* Tab Body */}
          <div className="p-6 sm:p-10">
            
            {/* TAB A: INFAK SEKALI */}
            {activeTab === 'sekali' && (
              <form id="form-infak-sekali" onSubmit={handleInfakSekaliSubmit} className="space-y-6 animate-in fade-in duration-150">
                <div className="text-center sm:text-left space-y-1.5">
                  <h4 className="text-lg font-serif font-bold text-slate-900">Sumbangan Sekali (Am)</h4>
                  <p className="text-xs text-stone-500 font-sans">Pilih nilai sumbangan sekali mengikut kemampuan anda. Tiada paksaan atau ketetapan bulanan.</p>
                </div>

                {/* Amount buttons */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[10, 30, 50, 100].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        setAmountSekali(val);
                        setCustomAmountSekali('');
                      }}
                      className={`py-3.5 rounded-xl border font-serif font-bold text-sm transition-all cursor-pointer ${
                        amountSekali === val && !customAmountSekali
                          ? 'bg-emerald-900 text-white border-emerald-900 shadow-sm' 
                          : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      RM {val}
                    </button>
                  ))}
                </div>

                {/* Custom Amount */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-600 mb-1.5">Nilai Sendiri (RM)</label>
                    <input
                      id="custom-sekali-input"
                      type="number"
                      placeholder="Masukkan nilai RM anda"
                      value={customAmountSekali}
                      onChange={(e) => {
                        setCustomAmountSekali(e.target.value);
                        setAmountSekali(0);
                      }}
                      className="w-full bg-stone-50 border border-stone-200 hover:border-emerald-900 rounded-xl px-4 py-2.5 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-900/10 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-600 mb-1.5">Nama Penyumbang (Opsional)</label>
                    <input
                      id="name-sekali-input"
                      type="text"
                      placeholder="Tinggalkan kosong untuk Hamba Allah"
                      value={nameSekali}
                      onChange={(e) => setNameSekali(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 hover:border-emerald-900 rounded-xl px-4 py-2.5 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-900/10 focus:bg-white"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    id="btn-submit-sekali"
                    type="submit"
                    className="w-full bg-emerald-900 hover:bg-emerald-850 text-white font-bold py-4 rounded-full text-xs uppercase tracking-wider border-0 shadow-sm hover:-translate-y-0.5 transition-all cursor-pointer text-center"
                  >
                    Infak Sekarang
                  </button>
                </div>
              </form>
            )}

            {/* TAB B: SAHABAT DELTA AQSA - INFAK BULANAN */}
            {activeTab === 'bulanan' && (
              <form id="form-infak-bulanan" onSubmit={handleInfakBulananSubmit} className="space-y-6 animate-in fade-in duration-150">
                <div className="text-center sm:text-left space-y-1.5">
                  <h4 className="text-lg font-serif font-bold text-slate-900">Sahabat DELTA AQSA — Komitmen Bulanan</h4>
                  <p className="text-xs text-stone-500 font-sans">
                    Sertai Sahabat DELTA AQSA dengan potongan infak bulanan konsisten bagi menjamin kecukupan kos operasi bulanan pendidikan Islam ini.
                  </p>
                </div>

                {/* Amount buttons */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[10, 30, 50, 100].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => {
                        setAmountBulanan(val);
                        setCustomAmountBulanan('');
                      }}
                      className={`py-3.5 rounded-xl border font-serif font-bold text-sm transition-all cursor-pointer ${
                        amountBulanan === val && !customAmountBulanan
                          ? 'bg-emerald-900 text-white border-emerald-900 shadow-sm' 
                          : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      RM {val} / bln
                    </button>
                  ))}
                </div>

                {/* Custom Amount */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-600 mb-1.5">Nilai Sendiri (RM/Bulan)</label>
                    <input
                      id="custom-bulanan-input"
                      type="number"
                      placeholder="Nilai tersendiri sebulan"
                      value={customAmountBulanan}
                      onChange={(e) => {
                        setCustomAmountBulanan(e.target.value);
                        setAmountBulanan(0);
                      }}
                      className="w-full bg-stone-50 border border-stone-200 hover:border-emerald-900 rounded-xl px-4 py-2.5 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-900/10 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-600 mb-1.5">Nama Sahabat AQSA (Opsional)</label>
                    <input
                      id="name-bulanan-input"
                      type="text"
                      placeholder="Masukkan nama penuh"
                      value={nameBulanan}
                      onChange={(e) => setNameBulanan(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 hover:border-emerald-900 rounded-xl px-4 py-2.5 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-900/10 focus:bg-white"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    id="btn-submit-bulanan"
                    type="submit"
                    className="w-full bg-emerald-900 hover:bg-emerald-850 text-white font-bold py-4 rounded-full text-xs uppercase tracking-wider border-0 shadow-sm hover:-translate-y-0.5 transition-all cursor-pointer text-center"
                  >
                    Jadi Sahabat DELTA AQSA
                  </button>
                </div>
              </form>
            )}

            {/* TAB C: TAJA KEPERLUAN */}
            {activeTab === 'taja' && (
              <form id="form-taja-keperluan" onSubmit={handleTajaSubmit} className="space-y-6 animate-in fade-in duration-150">
                <div className="text-center sm:text-left space-y-1.5">
                  <h4 className="text-lg font-serif font-bold text-slate-900">Pilih Keperluan Untuk Ditaja</h4>
                  <p className="text-xs text-stone-500 font-sans">Tajaan langsung mengikut keperluan spesifik material dan utiliti pembelajaran di DELTA AQSA.</p>
                </div>

                {/* List of Sponsorship items */}
                <div className="space-y-2.5">
                  {Object.entries(sponsorshipItems).map(([key, item]) => (
                    <label
                      key={key}
                      className={`flex items-start gap-3.5 p-4 rounded-2xl border text-sm cursor-pointer transition-all ${
                        tajaOption === key 
                          ? 'bg-emerald-50/50 border-emerald-900/30 text-stone-900 shadow-sm' 
                          : 'bg-stone-50 border-stone-200/80 text-stone-700 hover:bg-stone-100/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="taja_option"
                        checked={tajaOption === key}
                        onChange={() => setTajaOption(key)}
                        className="mt-1 text-emerald-900 focus:ring-emerald-900"
                      />
                      <div className="flex-grow">
                        <div className="flex justify-between items-center gap-2">
                          <span className="font-bold text-slate-800 text-sm">{item.label}</span>
                          <span className="font-serif font-bold text-emerald-900 text-sm shrink-0">RM {item.cost}</span>
                        </div>
                        <span className="text-xs text-stone-500 block mt-1 leading-relaxed font-sans">{item.desc}</span>
                      </div>
                    </label>
                  ))}
                </div>

                {/* Sponsor name */}
                <div>
                  <label className="block text-xs font-bold text-stone-600 mb-1.5">Nama Penaung / Penaja (Opsional)</label>
                  <input
                    id="name-taja-input"
                    type="text"
                    placeholder="Tinggalkan kosong untuk Hamba Allah"
                    value={tajaName}
                    onChange={(e) => setTajaName(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 hover:border-emerald-900 rounded-xl px-4 py-2.5 text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-900/10 focus:bg-white"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    id="btn-submit-taja"
                    type="submit"
                    className="w-full bg-emerald-900 hover:bg-emerald-850 text-white font-bold py-4 rounded-full text-xs uppercase tracking-wider border-0 shadow-sm hover:-translate-y-0.5 transition-all cursor-pointer text-center"
                  >
                    Taja Keperluan Sekarang
                  </button>
                </div>
              </form>
            )}

          </div>

          {/* Footer of the tabbed area */}
          <div className="bg-stone-50 px-6 py-4 border-t border-stone-100 flex items-center justify-center gap-2 text-xs text-stone-500 font-sans">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Semua sumbangan dilindungi oleh kaedah keselamatan SSL & resit pelepasan cukai simulasi dibekalkan.</span>
          </div>

        </div>

      </div>
    </section>
  );
};
