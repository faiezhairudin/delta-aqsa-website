import React, { useState, useMemo } from 'react';
import { Calendar, Filter, User, HelpCircle, UserCheck, AlertTriangle, CheckCircle, RefreshCw } from 'lucide-react';
import { useAppState } from '../StateContext';
import { ClassSchedule } from '../types';
import { classMatchesProgram, hasCapacityLimit, isClassAlmostFull, isClassFull, spotsRemaining as getSpotsRemaining } from '../scheduleUtils';

const vacancyText = (cls: ClassSchedule, left: number) =>
  hasCapacityLimit(cls) ? `${left} daripada ${cls.capacity} tempat masih tersedia` : 'Hubungi kami untuk semak kekosongan';

interface ScheduleTableProps {
  onSelectClass: (classId: string, programId: string) => void;
}

export const ScheduleTable: React.FC<ScheduleTableProps> = ({ onSelectClass }) => {
  const { classes, programs } = useAppState();

  // Filter States
  const [selectedProgramId, setSelectedProgramId] = useState<string>('all');
  const [selectedAge, setSelectedAge] = useState<string>('all');
  const [selectedDay, setSelectedDay] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');

  // Reset Filters
  const handleResetFilters = () => {
    setSelectedProgramId('all');
    setSelectedAge('all');
    setSelectedDay('all');
    setSelectedLevel('all');
  };

  // Extract unique filter values for selector menus
  const dayOptions = useMemo(() => {
    const days = classes.map(c => c.day);
    return ['all', ...Array.from(new Set(days))];
  }, [classes]);

  const levelOptions = useMemo(() => {
    const levels = classes.map(c => c.level);
    return ['all', ...Array.from(new Set(levels))];
  }, [classes]);

  const ageOptions = ['all', 'Kanak-Kanak', 'Dewasa'];

  // Filtered classes
  const filteredClasses = useMemo(() => {
    return classes.filter(cls => {
      const matchProgram = selectedProgramId === 'all' || classMatchesProgram(cls, selectedProgramId);
      const matchAge = selectedAge === 'all' || cls.ageGroup === selectedAge || cls.ageGroup === 'Semua Umur';
      const matchDay = selectedDay === 'all' || cls.day.includes(selectedDay);
      const matchLevel = selectedLevel === 'all' || cls.level === selectedLevel;
      return matchProgram && matchAge && matchDay && matchLevel;
    });
  }, [classes, selectedProgramId, selectedAge, selectedDay, selectedLevel]);

  return (
    <section id="schedule" className="py-20 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-bold text-emerald-900 uppercase tracking-widest bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-900/10">
            Ketersediaan Kelas
          </span>
          <h2 id="schedule-title" className="text-3xl md:text-4xl font-serif font-bold text-slate-900 leading-tight">
            Jadual Pengajian & Kekosongan Kelas
          </h2>
          <p className="text-slate-600 font-sans max-w-2xl mx-auto text-base">
            Gunakan penapis di bawah untuk menyemak ketersediaan slot kosong dan jadual waktu yang sesuai dengan rutin harian anda.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-[#FAF9F5] border border-stone-200/40 rounded-2xl p-6 mb-8 shadow-sm">
          <div className="flex items-center gap-2 mb-4 text-emerald-900 font-bold text-xs uppercase tracking-wider">
            <Filter className="w-4 h-4" />
            <span>Saring Jadual Pengajian</span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Filter Program */}
            <div>
              <label className="block text-xs font-bold text-stone-500 uppercase tracking-wide mb-1.5">Program Pengajian</label>
              <select
                id="filter-program"
                value={selectedProgramId}
                onChange={(e) => setSelectedProgramId(e.target.value)}
                className="w-full bg-white border border-stone-200 hover:border-emerald-500 rounded-xl px-3 py-2.5 text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              >
                <option value="all">Semua Program</option>
                {programs.map(p => (
                  <option key={p.id} value={p.id}>{p.title}</option>
                ))}
              </select>
            </div>

            {/* Filter Kategori Umur */}
            <div>
              <label className="block text-xs font-bold text-stone-500 uppercase tracking-wide mb-1.5">Kategori Umur</label>
              <select
                id="filter-age"
                value={selectedAge}
                onChange={(e) => setSelectedAge(e.target.value)}
                className="w-full bg-white border border-stone-200 hover:border-emerald-500 rounded-xl px-3 py-2.5 text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              >
                <option value="all">Semua Umur</option>
                {ageOptions.filter(o => o !== 'all').map(o => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>

            {/* Filter Hari */}
            <div>
              <label className="block text-xs font-bold text-stone-500 uppercase tracking-wide mb-1.5">Pilihan Hari</label>
              <select
                id="filter-day"
                value={selectedDay}
                onChange={(e) => setSelectedDay(e.target.value)}
                className="w-full bg-white border border-stone-200 hover:border-emerald-500 rounded-xl px-3 py-2.5 text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              >
                <option value="all">Semua Hari</option>
                {dayOptions.filter(o => o !== 'all').map(o => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>

            {/* Filter Tahap Bacaan */}
            <div>
              <label className="block text-xs font-bold text-stone-500 uppercase tracking-wide mb-1.5">Tahap Bacaan</label>
              <select
                id="filter-level"
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="w-full bg-white border border-stone-200 hover:border-emerald-500 rounded-xl px-3 py-2.5 text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              >
                <option value="all">Semua Tahap</option>
                {levelOptions.filter(o => o !== 'all').map(o => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>

          </div>

          {/* Reset Filters Trigger */}
          {(selectedProgramId !== 'all' || selectedAge !== 'all' || selectedDay !== 'all' || selectedLevel !== 'all') && (
            <div className="mt-4 pt-4 border-t border-stone-200/50 flex justify-end">
              <button
                id="btn-reset-filters"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-500 hover:text-emerald-700 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Kosongkan Saringan</span>
              </button>
            </div>
          )}
        </div>

        {/* Classes Table / Cards Section */}
        {filteredClasses.length === 0 ? (
          <div className="text-center py-16 bg-stone-50 rounded-2xl border border-dashed border-stone-200">
            <Calendar className="w-12 h-12 text-stone-400 mx-auto mb-4" />
            <h3 className="text-base font-serif font-semibold text-stone-800">Tiada Jadual Sepadan</h3>
            <p className="text-stone-500 text-sm mt-1 max-w-md mx-auto font-sans">
              Maaf, tiada kelas yang sepadan dengan pilihan saringan anda buat masa ini. Sila kosongkan penapis untuk melihat semua kelas aktif.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            
            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-hidden bg-white border border-stone-200/50 rounded-2xl shadow-sm">
              <table id="schedule-desktop-table" className="w-full border-collapse text-left text-sm">
                <thead className="bg-[#FAF9F5] border-b border-stone-200/50 text-slate-700 font-bold uppercase tracking-wider text-xs">
                  <tr>
                    <th className="px-6 py-4.5">Kelas & Guru</th>
                    <th className="px-6 py-4.5">Hari / Masa</th>
                    <th className="px-6 py-4.5">Tahap & Umur</th>
                    <th className="px-6 py-4.5">Kekosongan Slot</th>
                    <th className="px-6 py-4.5 text-right">Tindakan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-slate-700">
                  {filteredClasses.map((cls) => {
                    const spotsRemaining = getSpotsRemaining(cls);
                    const isFull = isClassFull(cls);
                    const isAlmostFull = isClassAlmostFull(cls);
                    
                    return (
                      <tr key={cls.id} id={`table-row-${cls.id}`} className="hover:bg-emerald-50/10 transition-colors">
                        
                        {/* Class and Teacher */}
                        <td className="px-6 py-5">
                          <div>
                            <span className="font-serif font-bold text-slate-900 block text-base">{cls.className}</span>
                            <span className="text-xs text-slate-500 inline-flex items-center gap-1.5 mt-1">
                              <User className="w-3.5 h-3.5 text-emerald-900" />
                              {cls.teacherName}
                            </span>
                            {cls.room && (
                              <span className="text-xs text-slate-500 block mt-1">{cls.room}</span>
                            )}
                          </div>
                        </td>

                        {/* Day and Time */}
                        <td className="px-6 py-5">
                          <div className="font-sans">
                            <span className="bg-emerald-50 text-emerald-900 text-xs font-semibold px-2.5 py-1 rounded-lg border border-emerald-900/10 inline-block">
                              {cls.day}
                            </span>
                            <span className="block text-xs text-stone-500 mt-1.5 font-medium">{cls.time}</span>
                          </div>
                        </td>

                        {/* Level and Age Group */}
                        <td className="px-6 py-5">
                          <div>
                            <span className="text-slate-800 block font-medium">{cls.level}</span>
                            <span className="text-[11px] bg-stone-100 text-stone-600 px-2 py-0.5 rounded-md mt-1 inline-block uppercase font-bold tracking-wider">
                              {cls.ageGroup}
                            </span>
                          </div>
                        </td>

                        {/* Remaining Vacancy Info */}
                        <td className="px-6 py-5">
                          <div className="space-y-1.5">
                            {/* Visual Spot count */}
                            <span className="text-xs font-semibold block text-stone-600">
                              {vacancyText(cls, spotsRemaining)}
                            </span>
                            
                            {/* Badges */}
                            <div className="inline-flex">
                              {isFull ? (
                                <span className="bg-red-50 text-red-700 border border-red-100 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider flex items-center gap-1">
                                  <AlertTriangle className="w-3 h-3" /> Penuh
                                </span>
                              ) : isAlmostFull ? (
                                <span className="bg-amber-50 text-amber-700 border border-amber-100 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider flex items-center gap-1">
                                  <AlertTriangle className="w-3 h-3" /> Hampir Penuh
                                </span>
                              ) : (
                                <span className="bg-emerald-50 text-emerald-900 border border-emerald-900/10 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider flex items-center gap-1">
                                  <CheckCircle className="w-3 h-3" /> Dibuka
                                </span>
                              )}
                            </div>
                          </div>
                        </td>

                        {/* CTA buttons */}
                        <td className="px-6 py-5 text-right">
                          <button
                            id={`btn-table-reg-${cls.id}`}
                            onClick={() => onSelectClass(cls.id, cls.programId)}
                            disabled={isFull}
                            className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-all ${
                              isFull 
                                ? 'bg-stone-100 text-stone-400 border-stone-200 cursor-not-allowed' 
                                : 'bg-emerald-900 hover:bg-emerald-850 text-white border-emerald-900 shadow-sm'
                            }`}
                          >
                            {isFull ? 'Tutup' : 'Daftar Kelas'}
                          </button>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Cards View */}
            <div id="schedule-mobile-cards" className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-4">
              {filteredClasses.map((cls) => {
                const spotsRemaining = getSpotsRemaining(cls);
                const isFull = isClassFull(cls);
                const isAlmostFull = isClassAlmostFull(cls);

                return (
                  <div 
                    key={cls.id}
                    id={`mobile-class-card-${cls.id}`}
                    className="bg-[#FAF9F5] hover:bg-white border border-stone-200/40 p-5 rounded-2xl shadow-sm space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-2.5">
                      <div className="flex justify-between items-start">
                        <span className="text-[11px] bg-stone-100 text-stone-600 px-2.5 py-0.5 rounded-md uppercase font-bold tracking-wider">
                          {cls.ageGroup} • {cls.level}
                        </span>
                        
                        {isFull ? (
                          <span className="bg-red-50 text-red-700 border border-red-100 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider flex items-center gap-1">
                            Penuh
                          </span>
                        ) : isAlmostFull ? (
                          <span className="bg-amber-50 text-amber-700 border border-amber-100 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider flex items-center gap-1">
                            Kekosongan Terhad
                          </span>
                        ) : (
                          <span className="bg-emerald-50 text-emerald-900 border border-emerald-900/10 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider flex items-center gap-1">
                            Dibuka
                          </span>
                        )}
                      </div>

                      <h4 className="font-serif font-bold text-stone-900 text-lg">{cls.className}</h4>
                      
                      <div className="text-stone-600 text-xs space-y-1.5 font-sans">
                        <div className="flex items-center">
                          <span className="font-semibold text-stone-800 w-16">Guru:</span>
                          <span>{cls.teacherName}</span>
                        </div>
                        {cls.room && (
                          <div className="flex items-center">
                            <span className="font-semibold text-stone-800 w-16">Bilik:</span>
                            <span>{cls.room.replace(/^Bilik /, '')}</span>
                          </div>
                        )}
                        <div className="flex items-center">
                          <span className="font-semibold text-stone-800 w-16">Hari:</span>
                          <span className="bg-emerald-50 text-emerald-900 font-semibold px-2 py-0.5 rounded-md border border-emerald-900/10">
                            {cls.day}
                          </span>
                        </div>
                        <div className="flex items-center">
                          <span className="font-semibold text-stone-800 w-16">Waktu:</span>
                          <span>{cls.time}</span>
                        </div>
                      </div>

                      <div className="bg-stone-50 border border-stone-100 p-3 rounded-xl text-[11px] text-stone-500">
                        <span className="font-semibold block text-stone-700">Kekosongan tempat:</span>
                        <span>{vacancyText(cls, spotsRemaining)}</span>
                      </div>
                    </div>

                    <button
                      id={`btn-mobile-reg-${cls.id}`}
                      onClick={() => onSelectClass(cls.id, cls.programId)}
                      disabled={isFull}
                      className={`w-full font-bold py-3.5 rounded-full text-xs uppercase tracking-wider text-center border transition-all duration-200 cursor-pointer ${
                        isFull 
                          ? 'bg-stone-100 text-stone-400 border-stone-200 cursor-not-allowed' 
                          : 'bg-emerald-900 hover:bg-emerald-850 text-white border-emerald-900 shadow-sm'
                      }`}
                    >
                      {isFull ? 'Kelas Ditutup' : 'Daftar Kelas Ini'}
                    </button>
                  </div>
                );
              })}
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
