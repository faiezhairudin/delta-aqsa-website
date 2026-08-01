import React, { useState } from 'react';
import { useAppState } from '../StateContext';
import { Shield, CreditCard, Building2, CheckCircle2, Loader2 } from 'lucide-react';

export const PaymentSimulator: React.FC = () => {
  const { activePayment, triggerPayment, completePayment } = useAppState();
  const [paymentStep, setPaymentStep] = useState<'details' | 'processing' | 'success'>('details');
  const [paymentMethod, setPaymentMethod] = useState<'fpx' | 'card'>('fpx');
  const [selectedBank, setSelectedBank] = useState('Maybank2u');
  const [cardNumber, setCardNumber] = useState('');

  if (!activePayment) return null;

  const banks = [
    'Maybank2u', 'CIMB Clicks', 'Bank Islam', 'RHB Now', 'Public Bank', 'AmOnline'
  ];

  const handlePay = () => {
    setPaymentStep('processing');
    
    // Simulate API delay
    setTimeout(() => {
      setPaymentStep('success');
    }, 2000);
  };

  const handleFinish = () => {
    completePayment();
    setPaymentStep('details');
    setCardNumber('');
  };

  const handleClose = () => {
    triggerPayment(null);
    setPaymentStep('details');
    setCardNumber('');
  };

  return (
    <div id="payment-simulator-overlay" className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-[#FDFBF7] rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-stone-200/30 relative animate-in zoom-in-95 duration-200">
        
        {/* Secure Top Header */}
        <div className="bg-emerald-900 text-white px-6 py-4 flex items-center justify-between border-b border-emerald-950">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-amber-500 fill-amber-500/20" />
            <span className="text-xs font-bold uppercase tracking-wider font-sans">Simulasi ToyyibPay / FPX</span>
          </div>
          {paymentStep !== 'processing' && (
            <button 
              onClick={handleClose}
              className="text-emerald-100 hover:text-white text-xs uppercase tracking-wider font-semibold cursor-pointer"
            >
              Batal
            </button>
          )}
        </div>

        {/* Step 1: Details and configuration */}
        {paymentStep === 'details' && (
          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Payment Summary */}
            <div className="bg-[#FAF9F5] border border-stone-200/40 p-4 rounded-2xl space-y-2">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wide">Butiran Bil / Transaksi</span>
              <h4 className="text-sm font-sans font-bold text-slate-900 line-clamp-1">{activePayment.itemName}</h4>
              <div className="flex justify-between items-baseline pt-2 border-t border-stone-200/30">
                <span className="text-xs text-slate-500">Jumlah Bayaran</span>
                <span className="text-xl font-sans font-bold text-emerald-900">RM {activePayment.amount.toFixed(2)}</span>
              </div>
            </div>

            {/* Selector Method */}
            <div className="space-y-2">
              <span className="block text-xs font-bold text-slate-700">Pilih Kaedah Pembayaran</span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('fpx')}
                  className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all text-xs font-bold cursor-pointer ${
                    paymentMethod === 'fpx' 
                      ? 'bg-emerald-50/50 border-emerald-900/40 text-emerald-900' 
                      : 'bg-white border-stone-200/40 text-slate-600 hover:bg-stone-50'
                  }`}
                >
                  <Building2 className="w-5 h-5" />
                  <span>FPX (Internet Banking)</span>
                </button>
                
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-xl border flex flex-col items-center gap-2 transition-all text-xs font-bold cursor-pointer ${
                    paymentMethod === 'card' 
                      ? 'bg-emerald-50/50 border-emerald-900/40 text-emerald-900' 
                      : 'bg-white border-stone-200/40 text-slate-600 hover:bg-stone-50'
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                  <span>Kad Debit / Kredit</span>
                </button>
              </div>
            </div>

            {/* FPX Bank selector */}
            {paymentMethod === 'fpx' ? (
              <div className="space-y-2 animate-in fade-in duration-150">
                <label className="block text-xs font-bold text-slate-700">Pilih Institusi Perbankan</label>
                <select
                  value={selectedBank}
                  onChange={(e) => setSelectedBank(e.target.value)}
                  className="w-full bg-[#FAF9F5] border border-stone-200/40 hover:border-emerald-900/30 rounded-xl px-3 py-2.5 text-sm text-slate-700 focus:outline-none"
                >
                  {banks.map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
            ) : (
              /* Credit Card Input Form */
              <div className="space-y-3 animate-in fade-in duration-150">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nombor Kad Debit/Kredit</label>
                  <input
                    type="text"
                    maxLength={16}
                    placeholder="4111 2222 3333 4444"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ''))}
                    className="w-full bg-[#FAF9F5] border border-stone-200/40 hover:border-emerald-900/30 rounded-xl px-3 py-2.5 text-sm text-slate-700 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Tarikh Tamat</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      maxLength={5}
                      className="w-full bg-[#FAF9F5] border border-stone-200/40 hover:border-emerald-900/30 rounded-xl px-3 py-2.5 text-sm text-slate-700 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">CVC</label>
                    <input
                      type="password"
                      maxLength={3}
                      placeholder="123"
                      className="w-full bg-[#FAF9F5] border border-stone-200/40 hover:border-emerald-900/30 rounded-xl px-3 py-2.5 text-sm text-slate-700 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Note about simulation */}
            <p className="text-[11px] text-amber-900 leading-normal bg-amber-50/50 p-3 rounded-xl border border-amber-200/40 font-medium">
              Nota: Ini ialah gerbang simulasi pengesahan bayaran. Tiada sebarang wang sebenar atau kad kredit anda yang akan dipotong.
            </p>

            {/* Execute Payment button */}
            <button
              onClick={handlePay}
              className="w-full bg-emerald-900 hover:bg-emerald-950 text-white font-semibold py-4 rounded-full text-xs uppercase tracking-wider transition-all border border-emerald-950 shadow-md cursor-pointer text-center"
            >
              Bayar RM {activePayment.amount.toFixed(2)}
            </button>

          </div>
        )}

        {/* Step 2: Processing Payment */}
        {paymentStep === 'processing' && (
          <div className="p-10 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto shadow-inner border border-emerald-100">
              <Loader2 className="w-8 h-8 text-emerald-900 animate-spin" />
            </div>
            <div className="space-y-1.5">
              <h4 className="text-lg font-sans font-bold text-slate-900">Menghubungi Bank</h4>
              <p className="text-slate-500 text-xs font-sans max-w-xs mx-auto">Sila tunggu sebentar. Kami sedang mengesahkan transaksi selamat anda dengan gerbang ToyyibPay...</p>
            </div>
          </div>
        )}

        {/* Step 3: Success Confirmation */}
        {paymentStep === 'success' && (
          <div className="p-8 sm:p-10 text-center space-y-6 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-900 rounded-full flex items-center justify-center mx-auto shadow-inner border-2 border-emerald-100">
              <CheckCircle2 className="w-10 h-10 text-emerald-900" />
            </div>

            <div className="space-y-2">
              <h4 className="text-xl font-sans font-bold text-slate-900">Pembayaran Berjaya!</h4>
              <p className="text-xs text-slate-500 leading-relaxed font-sans max-w-xs mx-auto">
                Transaksi anda disahkan secara telus. Resit bayaran rasmi dikemas kini ke database Delta Aqsa.
              </p>
            </div>

            {/* Mini Receipt */}
            <div className="bg-[#FAF9F5] border border-stone-200/40 rounded-2xl p-4 text-left text-xs font-sans space-y-1.5 max-w-xs mx-auto">
              <div className="flex justify-between text-slate-500"><span>No Rujukan:</span><span className="font-semibold text-slate-800">TXN-{Date.now().toString().slice(-6)}</span></div>
              <div className="flex justify-between text-slate-500"><span>Penerima:</span><span className="font-semibold text-slate-800">DELTA AQSA ACADEMY</span></div>
              <div className="flex justify-between text-slate-500"><span>Kaedah:</span><span className="font-semibold text-slate-800 uppercase">{paymentMethod} ({paymentMethod === 'fpx' ? selectedBank : 'Kad Kredit'})</span></div>
              <div className="flex justify-between text-slate-500 border-t border-stone-200/30 pt-1.5"><span>Jumlah Kasih:</span><span className="font-sans font-bold text-emerald-900 text-sm">RM {activePayment.amount.toFixed(2)}</span></div>
            </div>

            <button
              onClick={handleFinish}
              className="w-full bg-emerald-900 hover:bg-emerald-950 text-white font-semibold py-3.5 rounded-full text-xs uppercase tracking-wider border border-emerald-950 shadow-md cursor-pointer"
            >
              Kembali ke Laman Delta Aqsa
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
