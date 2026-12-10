import React, { useState, useEffect } from 'react';
import { CENTRE_PHONE } from '../data';
import { useAppState } from '../StateContext';
import { classMatchesProgram, hasCapacityLimit, isClassFull, spotsRemaining as getSpotsRemaining } from '../scheduleUtils';
import { CheckCircle2, MessageSquare, CreditCard, BookOpen } from 'lucide-react';

interface RegistrationFormProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedProgramId?: string;
  preselectedClassId?: string;
}

export const RegistrationForm: React.FC<RegistrationFormProps> = ({
  isOpen,
  onClose,
  preselectedProgramId = '',
  preselectedClassId = ''
}) => {
  const { programs, classes, addRegistration, triggerPayment } = useAppState();

  // Form State
  const [studentName, setStudentName] = useState('');
  const [age, setAge] = useState('');
  const [parentName, setParentName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [programId, setProgramId] = useState(preselectedProgramId);
  const [currentLevel, setCurrentLevel] = useState('');
  const [scheduleId, setScheduleId] = useState(preselectedClassId);
  const [notes, setNotes] = useState('');

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [registeredRecord, setRegisteredRecord] = useState<any>(null);
  const [validationError, setValidationError] = useState('');

  // Sync pre-selections when props change
  useEffect(() => {
    if (preselectedProgramId) setProgramId(preselectedProgramId);
    if (preselectedClassId) setScheduleId(preselectedClassId);
  }, [preselectedProgramId, preselectedClassId]);

  // When programId changes, filter classes or set appropriate default class
  useEffect(() => {
    if (programId && !preselectedClassId) {
      const linkedClasses = classes.filter(c => classMatchesProgram(c, programId));
      if (linkedClasses.length > 0) {
        setScheduleId(linkedClasses[0].id);
      } else {
        setScheduleId('');
      }
    }
  }, [programId, classes, preselectedClassId]);

  if (!isOpen) return null;

  const currentSelectedProgram = programs.find(p => p.id === programId);
  const availableClassesForProgram = classes.filter(c => classMatchesProgram(c, programId));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (!studentName || !age || !whatsapp || !programId || !scheduleId || !currentLevel) {
      setValidationError('Sila isi semua maklumat bertanda bintang (*).');
      return;
    }

    const regAge = parseInt(age, 10);
    if (isNaN(regAge) || regAge <= 0) {
      setValidationError('Sila masukkan nilai umur yang sah.');
      return;
    }

    // Submit via Context
    const record = addRegistration({
      studentName,
      age: regAge,
      parentName,
      whatsapp,
      programId,
      currentLevel,
      scheduleId,
      notes
    });

    setRegisteredRecord(record);
    setIsSubmitted(true);
  };

  const handleWhatsappSimulate = () => {
    const text = `Assalamualaikum DELTA AQSA, saya ingin bertanya berkenaan pendaftaran anak/saya iaitu ${studentName} bagi program ${currentSelectedProgram?.title || 'Pengajian Al-Quran'}.`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${CENTRE_PHONE.whatsapp}?text=${encoded}`, '_blank');
  };

  const handlePayRegistrationFee = () => {
    if (!registeredRecord || !currentSelectedProgram) return;
    
    // Open payment gateway simulator
    triggerPayment({
      type: 'registration',
      amount: currentSelectedProgram.fee,
      itemName: `Yuran Bulanan - ${currentSelectedProgram.title}`,
      payloadId: registeredRecord.id
    });
    
    onClose();
  };

  return (
    <div id="registration-overlay" className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl border border-stone-200/30 my-8 animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          id="btn-close-register"
          onClick={onClose}
          className="absolute top-4 right-4 text-stone-400 hover:text-stone-600 p-2 rounded-xl hover:bg-[#FAF9F5] cursor-pointer"
        >
          ✕
        </button>

        {!isSubmitted ? (
          <form id="student-reg-form" onSubmit={handleSubmit} className="space-y-6">
            
            {/* Form Header */}
            <div>
              <div className="flex items-center gap-2 text-emerald-900 mb-1.5">
                <BookOpen className="w-5 h-5 text-amber-500 fill-amber-500/20" />
                <span className="text-xs font-bold uppercase tracking-wider">Borang Kemasukan Pelajar</span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-900">
                Sertai Keluarga DELTA AQSA
              </h3>
              <p className="text-slate-655 text-xs sm:text-sm mt-1">
                Lengkapkan butiran ringkas di bawah. Pihak kami akan menyusun kelas terbaik buat anda.
              </p>
            </div>

            {validationError && (
              <div className="p-3.5 bg-red-50 border border-red-200/60 text-red-700 text-xs rounded-xl font-medium">
                ⚠️ {validationError}
              </div>
            )}

            {/* Grid fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Student Name */}
              <div>
                <label className="block text-xs font-bold text-slate-705 mb-1.5">Nama Pelajar *</label>
                <input
                  id="reg-student-name"
                  type="text"
                  placeholder="Nama penuh pelajar"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full bg-[#FAF9F5] border border-stone-200/60 hover:border-emerald-900/30 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-emerald-900/30 focus:bg-white transition-all"
                  required
                />
              </div>

              {/* Student Age */}
              <div>
                <label className="block text-xs font-bold text-slate-705 mb-1.5">Umur Pelajar *</label>
                <input
                  id="reg-student-age"
                  type="number"
                  placeholder="Contoh: 8 atau 35"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full bg-[#FAF9F5] border border-stone-200/60 hover:border-emerald-900/30 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-emerald-900/30 focus:bg-white transition-all"
                  required
                />
              </div>

              {/* Guardian Name */}
              <div>
                <label className="block text-xs font-bold text-slate-705 mb-1.5">
                  Nama Ibu Bapa / Penjaga <span className="text-stone-400 font-normal">(Opsional jika dewasa)</span>
                </label>
                <input
                  id="reg-guardian-name"
                  type="text"
                  placeholder="Nama penjaga"
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  className="w-full bg-[#FAF9F5] border border-stone-200/60 hover:border-emerald-900/30 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-emerald-900/30 focus:bg-white transition-all"
                />
              </div>

              {/* WhatsApp Number */}
              <div>
                <label className="block text-xs font-bold text-slate-705 mb-1.5">Nombor Telefon WhatsApp *</label>
                <input
                  id="reg-whatsapp"
                  type="tel"
                  placeholder="Contoh: 60123456789"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="w-full bg-[#FAF9F5] border border-stone-200/60 hover:border-emerald-900/30 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-emerald-900/30 focus:bg-white transition-all"
                  required
                />
              </div>

              {/* Program Pilihan */}
              <div>
                <label className="block text-xs font-bold text-slate-705 mb-1.5">Program Pilihan *</label>
                <select
                  id="reg-program-id"
                  value={programId}
                  onChange={(e) => setProgramId(e.target.value)}
                  className="w-full bg-[#FAF9F5] border border-stone-200/60 hover:border-emerald-900/30 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-emerald-900/30 focus:bg-white transition-all"
                  required
                >
                  <option value="">-- Pilih Program --</option>
                  {programs.map(p => (
                    <option key={p.id} value={p.id}>{p.title}</option>
                  ))}
                </select>
              </div>

              {/* Tahap Bacaan Semasa */}
              <div>
                <label className="block text-xs font-bold text-slate-705 mb-1.5">Tahap Bacaan Al-Quran Semasa *</label>
                <select
                  id="reg-current-level"
                  value={currentLevel}
                  onChange={(e) => setCurrentLevel(e.target.value)}
                  className="w-full bg-[#FAF9F5] border border-stone-200/60 hover:border-emerald-900/30 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-emerald-900/30 focus:bg-white transition-all"
                  required
                >
                  <option value="">-- Pilih Tahap --</option>
                  <option value="Sangat Asas (Iqra 1-3)">Sangat Asas (Baru kenal huruf & Iqra 1-3)</option>
                  <option value="Asas (Iqra 4-6)">Asas (Kenal tajwid asas & Iqra 4-6)</option>
                  <option value="Sederhana (Tahsin Al-Quran)">Sederhana (Membaca merangkak-rangkak tapi boleh)</option>
                  <option value="Lancar (Tadabbur/Hafazan)">Lancar (Lancar tajwid & sedia menghafal)</option>
                </select>
              </div>

            </div>

            {/* Class Schedule Picker linked with selected Program */}
            {programId && (
              <div className="bg-emerald-50/20 p-4 rounded-2xl border border-emerald-900/10">
                <label className="block text-xs font-bold text-emerald-900 mb-1.5">Waktu / Jadual Kelas Pilihan *</label>
                {availableClassesForProgram.length === 0 ? (
                  <p className="text-stone-500 text-xs">Tiada kelas khusus dikesan untuk program ini. Urus setia kami akan mengaturnya.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {availableClassesForProgram.map(cls => {
                      const spotsRemaining = getSpotsRemaining(cls);
                      const isFull = isClassFull(cls);

                      return (
                        <label 
                          key={cls.id}
                          className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                            scheduleId === cls.id 
                              ? 'bg-emerald-900 text-white border-emerald-900 shadow-sm' 
                              : 'bg-white text-stone-700 border-stone-200/40 hover:bg-[#FAF9F5]'
                          } ${isFull ? 'opacity-55 cursor-not-allowed' : ''}`}
                        >
                          <input
                            type="radio"
                            name="schedule_picker"
                            disabled={isFull}
                            checked={scheduleId === cls.id}
                            onChange={() => setScheduleId(cls.id)}
                            className="mt-0.5 text-emerald-900 focus:ring-emerald-900"
                          />
                          <div>
                            <span className="font-bold block">{cls.className}</span>
                            <span className={`block text-[10px] ${scheduleId === cls.id ? 'text-emerald-100' : 'text-stone-500'}`}>
                              {cls.day} ({cls.time})
                            </span>
                            <span className={`block text-[9px] mt-1 font-semibold ${scheduleId === cls.id ? 'text-amber-300' : 'text-emerald-900'}`}>
                              {isFull ? 'Penuh' : hasCapacityLimit(cls) ? `${spotsRemaining} tempat tersedia` : 'Dibuka'}
                            </span>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Additional Notes */}
            <div>
              <label className="block text-xs font-bold text-slate-705 mb-1.5">Catatan Tambahan (Opsional)</label>
              <textarea
                id="reg-notes"
                placeholder="Maklumkan jika ada sebarang isu kesihatan, ketetapan waktu khusus atau latar belakang pengajian anda"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className="w-full bg-[#FAF9F5] border border-stone-200/60 hover:border-emerald-900/30 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-emerald-900/30 focus:bg-white transition-all"
              />
            </div>

            {/* Pricing Summary Widget */}
            {currentSelectedProgram && (
              <div className="flex items-center justify-between p-4 rounded-2xl bg-amber-50/50 border border-amber-200/60 text-stone-800">
                <div className="flex items-center gap-2">
                  <span className="text-xs bg-amber-400 text-stone-900 font-bold px-2 py-0.5 rounded-md uppercase">Yuran Komitmen</span>
                  <span className="text-xs text-stone-600">Terbuka kepada tajaan jika tidak berkemampuan</span>
                </div>
                <span className="font-serif font-bold text-emerald-900 text-lg">RM {currentSelectedProgram.fee}/bulan</span>
              </div>
            )}

            {/* Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                id="btn-cancel-reg-flow"
                type="button"
                onClick={onClose}
                className="w-full sm:w-1/3 bg-[#FAF9F5] hover:bg-stone-100 text-stone-700 font-bold uppercase tracking-wider py-3.5 rounded-full text-xs border border-stone-200/40 cursor-pointer"
              >
                Batalkan
              </button>
              
              <button
                id="btn-submit-reg-flow"
                type="submit"
                className="w-full sm:w-2/3 bg-emerald-900 hover:bg-emerald-950 text-white font-bold uppercase tracking-wider py-3.5 rounded-full text-xs shadow-md shadow-emerald-900/10 transition-all cursor-pointer"
              >
                Hantar Pendaftaran & Tasmik
              </button>
            </div>

          </form>
        ) : (
          /* Successful Submission Screen */
          <div className="text-center py-8 space-y-6">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-900 rounded-full flex items-center justify-center mx-auto shadow-inner border border-emerald-900/10">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-serif font-bold text-slate-900">Pendaftaran Berjaya Diterima!</h3>
              <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                “Terima kasih kerana mendaftar. Pihak DELTA AQSA akan menghubungi anda melalui WhatsApp untuk penilaian ringkas dan pengesahan kelas.”
              </p>
            </div>

            {/* Submitted Data Recap */}
            <div className="bg-[#FAF9F5] border border-stone-200/40 rounded-2xl p-5 max-w-md mx-auto text-left text-xs space-y-2 font-sans">
              <span className="font-bold uppercase tracking-wider text-emerald-900 text-[10px] block border-b border-stone-200/20 pb-1.5">Recap Butiran Pendaftaran</span>
              <div className="flex justify-between"><span className="text-stone-500">Nama Pelajar:</span><span className="font-semibold text-slate-800">{studentName}</span></div>
              <div className="flex justify-between"><span className="text-stone-500">Umur / No. WhatsApp:</span><span className="font-semibold text-slate-800">{age} Tahun • {whatsapp}</span></div>
              <div className="flex justify-between"><span className="text-stone-500">Program Dipilih:</span><span className="font-semibold text-slate-800">{currentSelectedProgram?.title}</span></div>
              <div className="flex justify-between"><span className="text-stone-500">Yuran Pengajian:</span><span className="font-bold text-emerald-900">RM {currentSelectedProgram?.fee}/bulan</span></div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3 max-w-md mx-auto">
              
              <button
                id="btn-pay-now-sim"
                onClick={handlePayRegistrationFee}
                className="w-full sm:w-1/2 bg-emerald-900 hover:bg-emerald-950 text-white font-bold uppercase tracking-wider py-3 rounded-full text-xs flex items-center justify-center gap-1.5 shadow transition-all cursor-pointer"
              >
                <CreditCard className="w-4 h-4" />
                <span>Bayar Yuran Secara Online</span>
              </button>

              <button
                id="btn-ask-wa-sim"
                onClick={handleWhatsappSimulate}
                className="w-full sm:w-1/2 bg-[#FAF9F5] hover:bg-stone-100 text-stone-700 font-bold uppercase tracking-wider py-3 rounded-full text-xs flex items-center justify-center gap-1.5 border border-stone-200/40 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-emerald-900" />
                <span>Tanya Melalui WhatsApp</span>
              </button>

            </div>

            <div className="pt-4">
              <button
                id="btn-success-close"
                onClick={() => {
                  setIsSubmitted(false);
                  setStudentName('');
                  setAge('');
                  setParentName('');
                  setWhatsapp('');
                  setNotes('');
                  onClose();
                }}
                className="text-stone-500 hover:text-slate-800 text-xs font-bold underline cursor-pointer"
              >
                Selesai & Tutup Tetingkap
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
