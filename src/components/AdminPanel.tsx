import React, { useState } from 'react';
import { useAppState } from '../StateContext';
import { ClassSchedule, Program, VideoLesson } from '../types';
import { Users, Calendar, GraduationCap, Coins, Bell, Settings, Plus, Trash2, Edit3, Check, Eye, Video, Tv, Play } from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const {
    programs,
    classes,
    registrations,
    infakTransactions,
    notifications,
    videos,
    infakGoal,
    infakCurrent,
    stats,
    updateRegistrationStatus,
    updateRegistrationPayment,
    deleteRegistration,
    updateProgram,
    updateClassSchedule,
    addClassSchedule,
    deleteClassSchedule,
    updateStats,
    addVideo,
    updateVideo,
    deleteVideo,
    addNotification,
    clearNotifications
  } = useAppState();

  const [activeTab, setActiveTab] = useState<'pendaftaran' | 'kelas' | 'program' | 'videos' | 'statistik' | 'notifikasi'>('pendaftaran');

  // Form states for creating/editing a class
  const [showAddClass, setShowAddClass] = useState(false);
  const [newClassName, setNewClassName] = useState('');
  const [newClassTeacher, setNewClassTeacher] = useState('');
  const [newClassDay, setNewClassDay] = useState('Sabtu');
  const [newClassTime, setNewClassTime] = useState('09:00 - 11:00');
  const [newClassLevel, setNewClassLevel] = useState('Sederhana');
  const [newClassAge, setNewClassAge] = useState('Dewasa');
  const [newClassCapacity, setNewClassCapacity] = useState('15');
  const [newClassProgramId, setNewClassProgramId] = useState(programs[0]?.id || '');

  // Form states for adding a new video lesson
  const [showAddVideo, setShowAddVideo] = useState(false);
  const [vidTitle, setVidTitle] = useState('');
  const [vidDesc, setVidDesc] = useState('');
  const [vidCategory, setVidCategory] = useState<VideoLesson['category']>('Tahsin Al-Quran');
  const [vidUrl, setVidUrl] = useState('');
  const [vidDuration, setVidDuration] = useState('15:00');
  const [vidInstructor, setVidInstructor] = useState('Ustaz Ahmad Syakir, Lc');
  const [vidLevel, setVidLevel] = useState<VideoLesson['level']>('Semua Tahap');
  const [vidSurah, setVidSurah] = useState('');
  const [vidNotes, setVidNotes] = useState('');

  const handleCreateVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vidTitle || !vidUrl) return;

    addVideo({
      title: vidTitle,
      description: vidDesc || 'Penerangan video pembelajaran online DELTA AQSA.',
      category: vidCategory,
      youtubeUrl: vidUrl,
      duration: vidDuration || '10:00',
      instructor: vidInstructor || 'Ustaz Ahmad Syakir, Lc',
      level: vidLevel,
      surahReference: vidSurah || undefined,
      notes: vidNotes || undefined
    });

    // Reset Form
    setVidTitle('');
    setVidDesc('');
    setVidUrl('');
    setVidSurah('');
    setVidNotes('');
    setShowAddVideo(false);
  };


  // Form states for stats
  const [statStudents, setStatStudents] = useState(stats.studentsCount.toString());
  const [statTeachers, setStatTeachers] = useState(stats.teachersCount.toString());
  const [statSessions, setStatSessions] = useState(stats.sessionsCount.toString());

  const handleCreateClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClassName || !newClassTeacher) return;

    addClassSchedule({
      className: newClassName,
      programId: newClassProgramId,
      teacherName: newClassTeacher,
      day: newClassDay,
      time: newClassTime,
      level: newClassLevel,
      ageGroup: newClassAge,
      capacity: parseInt(newClassCapacity, 10) || 15,
      status: 'Dibuka'
    });

    // Reset Form
    setNewClassName('');
    setNewClassTeacher('');
    setShowAddClass(false);
  };

  const handleUpdateStatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateStats({
      studentsCount: parseInt(statStudents, 10) || 0,
      teachersCount: parseInt(statTeachers, 10) || 0,
      sessionsCount: parseInt(statSessions, 10) || 0
    });
  };

  return (
    <section id="admin-panel" className="py-12 bg-slate-950 text-white border-t border-slate-900 animate-in fade-in duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Admin Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-900 pb-8 mb-8">
          <div>
            <div className="flex items-center gap-2 text-amber-500">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest font-sans">Sistem Pentadbiran Belakang Delta Aqsa</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1">
              Papan Kawalan Utama (Admin)
            </h2>
          </div>
          <div className="bg-slate-900 p-1.5 rounded-xl border border-slate-850 text-[10px] uppercase tracking-wider font-bold text-slate-450">
            Akses Penuh • Simulasi Database Aktif
          </div>
        </div>

        {/* Outer Flex Container for Tabs Side-by-Side on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Tabs Menu Column - Left */}
          <div className="lg:col-span-3 space-y-2">
            {[
              { id: 'pendaftaran', label: 'Senarai Pendaftaran', icon: Users, badge: registrations.length },
              { id: 'kelas', label: 'Urus Jadual & Kekosongan', icon: Calendar, badge: classes.length },
              { id: 'program', label: 'Modul & Yuran', icon: GraduationCap },
              { id: 'videos', label: 'Video Pembelajaran', icon: Tv, badge: videos.length },
              { id: 'statistik', label: 'Statistik & Infak', icon: Coins },
              { id: 'notifikasi', label: 'Notifikasi & Log', icon: Bell, badge: notifications.length }
            ].map(tab => {

              const IconComp = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-full text-xs uppercase tracking-wider font-bold transition-all cursor-pointer ${
                    activeTab === tab.id 
                      ? 'bg-amber-500 text-slate-950 shadow-md' 
                      : 'bg-slate-900 text-slate-300 hover:bg-slate-850 border border-slate-850 hover:border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <IconComp className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </div>
                  {tab.badge !== undefined && tab.badge > 0 && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${activeTab === tab.id ? 'bg-slate-950 text-white' : 'bg-slate-800 text-slate-100'}`}>
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Tab Panel Container - Right */}
          <div className="lg:col-span-9 bg-slate-900/60 border border-slate-900 p-6 sm:p-8 rounded-3xl min-h-[500px]">
            
            {/* PANEL A: PENDAFTARAN */}
            {activeTab === 'pendaftaran' && (
              <div className="space-y-6 animate-in fade-in duration-150">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-white">Senarai Borang Masuk Pelajar</h3>
                    <p className="text-xs text-slate-400 mt-1">Urus permohonan tasmik, tukar status bayaran yuran dan kemas kini pendaftaran pelajar.</p>
                  </div>
                </div>

                {registrations.length === 0 ? (
                  <div className="text-center py-16 bg-slate-950 rounded-2xl border border-dashed border-slate-900">
                    <Users className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                    <span className="text-sm text-slate-400 font-sans font-medium block">Tiada Pendaftaran Masuk</span>
                    <p className="text-xs text-slate-500 mt-1">Sila layari borang pendaftaran di laman web pelajar untuk melakukan simulasi mendaftar.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {registrations.map(reg => {
                      const prog = programs.find(p => p.id === reg.programId);
                      const cls = classes.find(c => c.id === reg.scheduleId);

                      return (
                        <div key={reg.id} className="bg-slate-950 border border-slate-900 rounded-2xl p-5 space-y-4 text-xs sm:text-sm font-sans">
                          
                          {/* Header of registration bar */}
                          <div className="flex flex-col sm:flex-row justify-between gap-3 sm:items-center border-b border-slate-900 pb-3">
                            <div>
                              <span className="text-amber-500 font-bold block text-sm">{reg.studentName} ({reg.age} Thn)</span>
                              <span className="text-slate-400 block text-xs mt-1">Daftar: {reg.date} • No. WhatsApp: <span className="font-semibold text-white">{reg.whatsapp}</span></span>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              {/* Payment status toggle */}
                              <button
                                onClick={() => updateRegistrationPayment(reg.id, reg.paymentStatus === 'Selesai' ? 'Belum Dibayar' : 'Selesai')}
                                className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wide uppercase border cursor-pointer ${
                                  reg.paymentStatus === 'Selesai'
                                    ? 'bg-emerald-950/40 text-emerald-400 border-emerald-900/60'
                                    : 'bg-amber-950/30 text-amber-400 border-amber-900/40'
                                }`}
                              >
                                Yuran: {reg.paymentStatus}
                              </button>

                              {/* Status Select menu */}
                              <select
                                value={reg.status}
                                onChange={(e) => updateRegistrationStatus(reg.id, e.target.value as any)}
                                className="bg-slate-900 border border-slate-850 text-slate-100 rounded px-2 py-1 text-[11px] focus:outline-none"
                              >
                                <option value="Baru">Baru</option>
                                <option value="Dihubungi">Dihubungi</option>
                                <option value="Disahkan">Disahkan</option>
                                <option value="Dibatalkan">Dibatalkan</option>
                              </select>

                              {/* Delete */}
                              <button
                                onClick={() => deleteRegistration(reg.id)}
                                className="text-red-400 hover:text-red-300 p-1 rounded hover:bg-slate-900 cursor-pointer"
                                title="Buang"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* Detail summary inside registration card */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-slate-350 text-xs">
                            <div>
                              <span className="text-slate-550 font-bold block">Program Pengajian:</span>
                              <span className="text-white mt-0.5 block font-serif font-semibold">{prog?.title || 'Program Al-Quran'}</span>
                            </div>
                            <div>
                              <span className="text-slate-550 font-bold block">Sesi / Waktu Dipilih:</span>
                              <span className="text-white mt-0.5 block">{cls ? `${cls.className} (${cls.day} ${cls.time})` : 'Akan Diatur'}</span>
                            </div>
                            <div>
                              <span className="text-slate-550 font-bold block">Tahap Bacaan Semasa:</span>
                              <span className="text-white mt-0.5 block font-medium">{reg.currentLevel}</span>
                            </div>
                          </div>

                          {reg.notes && (
                            <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-850 text-[11px] text-slate-400">
                              <span className="font-bold text-slate-550 block">Catatan Pelajar:</span>
                              <p className="mt-0.5">{reg.notes}</p>
                            </div>
                          )}

                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* PANEL B: KELAS & JADUAL */}
            {activeTab === 'kelas' && (
              <div className="space-y-6 animate-in fade-in duration-150">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-white">Urus Jadual Pengajian</h3>
                    <p className="text-xs text-slate-400 mt-1">Ubahsuai kapasiti pelajar harian, tukar pengajar, dan tambah jadual waktu kelas baru.</p>
                  </div>
                  <button
                    onClick={() => setShowAddClass(!showAddClass)}
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-[10px] uppercase tracking-wider px-4 py-2.5 rounded-full flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{showAddClass ? 'Batal Tambah' : 'Tambah Kelas Baru'}</span>
                  </button>
                </div>

                {/* Form to Add New Class */}
                {showAddClass && (
                  <form onSubmit={handleCreateClass} className="bg-slate-950 border border-slate-900 p-5 rounded-2xl space-y-4 animate-in slide-in-from-top-3 duration-200">
                    <span className="font-serif font-bold text-amber-400 text-sm block">Butiran Kelas Baru</span>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1">Nama Kelas *</label>
                        <input
                          type="text"
                          placeholder="Cth: Tahsin Sesi Hujung Minggu"
                          value={newClassName}
                          onChange={(e) => setNewClassName(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1">Nama Guru *</label>
                        <input
                          type="text"
                          placeholder="Cth: Ustaz Syakir"
                          value={newClassTeacher}
                          onChange={(e) => setNewClassTeacher(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1">Program Rujukan *</label>
                        <select
                          value={newClassProgramId}
                          onChange={(e) => setNewClassProgramId(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                        >
                          {programs.map(p => (
                            <option key={p.id} value={p.id}>{p.title}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1">Hari Pengajian</label>
                        <input
                          type="text"
                          value={newClassDay}
                          onChange={(e) => setNewClassDay(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1">Waktu Sesi</label>
                        <input
                          type="text"
                          value={newClassTime}
                          onChange={(e) => setNewClassTime(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1">Tahap Bacaan</label>
                        <input
                          type="text"
                          value={newClassLevel}
                          onChange={(e) => setNewClassLevel(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1">Kategori Umur</label>
                        <select
                          value={newClassAge}
                          onChange={(e) => setNewClassAge(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                        >
                          <option value="Kanak-Kanak">Kanak-Kanak</option>
                          <option value="Dewasa">Dewasa</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-400 mb-1">Kapasiti Tempat (Had Maksimum) *</label>
                        <input
                          type="number"
                          value={newClassCapacity}
                          onChange={(e) => setNewClassCapacity(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                          required
                        />
                      </div>

                    </div>

                    <button
                      type="submit"
                      className="w-full bg-emerald-900 hover:bg-emerald-950 text-white font-bold py-2.5 rounded-full text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Daftarkan Jadual Waktu Ini
                    </button>
                  </form>
                )}

                {/* List of active Classes to edit */}
                <div className="space-y-3">
                  {classes.map(c => {
                    const prog = programs.find(p => p.id === c.programId);
                    return (
                      <div key={c.id} className="bg-slate-950 border border-slate-900 p-4 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs font-sans">
                        <div>
                          <span className="font-serif font-bold text-white text-sm block">{c.className}</span>
                          <span className="text-slate-400 block mt-0.5">Program: {prog?.title} • Guru: <span className="text-stone-200">{c.teacherName}</span></span>
                          <span className="text-amber-400 block mt-1">{c.day} ({c.time})</span>
                        </div>

                        {/* Interactive Edit Inputs */}
                        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                          
                          {/* Filled counts */}
                          <div className="flex items-center gap-1">
                            <span className="text-slate-550 text-[10px] font-bold uppercase">Terisi:</span>
                            <input
                              type="number"
                              value={c.filled}
                              min={0}
                              max={c.capacity}
                              onChange={(e) => updateClassSchedule(c.id, { filled: parseInt(e.target.value, 10) || 0 })}
                              className="w-14 bg-slate-900 border border-slate-850 rounded text-center text-xs py-1 text-white font-bold"
                            />
                          </div>

                          {/* Capacity counts */}
                          <div className="flex items-center gap-1">
                            <span className="text-slate-550 text-[10px] font-bold uppercase">Kapasiti:</span>
                            <input
                              type="number"
                              value={c.capacity}
                              min={1}
                              onChange={(e) => updateClassSchedule(c.id, { capacity: parseInt(e.target.value, 10) || 1 })}
                              className="w-14 bg-slate-900 border border-slate-850 rounded text-center text-xs py-1 text-white font-bold"
                            />
                          </div>

                          {/* Delete schedule */}
                          <button
                            onClick={() => deleteClassSchedule(c.id)}
                            className="bg-red-950/40 hover:bg-red-950 text-red-400 p-2 rounded-xl border border-red-900/40 cursor-pointer"
                            title="Buang Kelas"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>

                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
            )}

            {/* PANEL C: PROGRAM & YURAN */}
            {activeTab === 'program' && (
              <div className="space-y-6 animate-in fade-in duration-150">
                <div>
                  <h3 className="text-xl font-serif font-bold text-white">Yuran & Modul Sukatan</h3>
                  <p className="text-xs text-slate-400 mt-1">Admin boleh melaras yuran bulanan program. Nilai ini akan dipaparkan secara langsung kepada pelajar.</p>
                </div>

                <div className="space-y-4">
                  {programs.map(p => (
                    <div key={p.id} className="bg-slate-950 border border-slate-900 p-5 rounded-2xl text-xs sm:text-sm font-sans space-y-3">
                      <div className="flex justify-between items-start gap-4">
                        <span className="font-serif font-bold text-amber-500 text-base">{p.title}</span>
                        
                        {/* Interactive Fee modifier */}
                        <div className="flex items-center gap-2">
                          <span className="text-slate-400 font-bold text-xs uppercase">Yuran:</span>
                          <div className="relative">
                            <span className="absolute left-2.5 top-2 text-slate-400 font-bold text-xs">RM</span>
                            <input
                              type="number"
                              value={p.fee}
                              onChange={(e) => updateProgram(p.id, { fee: parseInt(e.target.value, 10) || 0 })}
                              className="bg-slate-900 border border-slate-850 text-white font-bold font-serif rounded-lg pl-8 pr-2 py-1.5 w-24 text-sm focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-stone-350 text-xs">
                        <div>
                          <label className="block text-slate-500 font-bold uppercase text-[10px] mb-1">Sasaran Umur</label>
                          <input
                            type="text"
                            value={p.ageGroup}
                            onChange={(e) => updateProgram(p.id, { ageGroup: e.target.value })}
                            className="w-full bg-slate-900 border border-slate-850 rounded px-2 py-1.5 text-slate-250 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-slate-500 font-bold uppercase text-[10px] mb-1">Jadual Umum</label>
                          <input
                            type="text"
                            value={p.schedule}
                            onChange={(e) => updateProgram(p.id, { schedule: e.target.value })}
                            className="w-full bg-slate-900 border border-slate-850 rounded px-2 py-1.5 text-slate-250 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-slate-500 font-bold uppercase text-[10px] mb-1">Keterangan Ringkas</label>
                        <textarea
                          value={p.description}
                          onChange={(e) => updateProgram(p.id, { description: e.target.value })}
                          rows={2}
                          className="w-full bg-slate-900 border border-slate-850 rounded-xl px-3 py-1.5 text-xs text-slate-250 focus:outline-none focus:bg-slate-900"
                        />
                      </div>

                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* PANEL VIDEO PEMBELAJARAN */}
            {activeTab === 'videos' && (
              <div className="space-y-6 animate-in fade-in duration-150">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-white">Pengurusan Video Pembelajaran Online</h3>
                    <p className="text-xs text-slate-400 mt-1">Tambah, kemaskini atau buang rakaman video tajwid, asas Al-Quran dan bimbingan solat untuk pelajar.</p>
                  </div>
                  <button
                    onClick={() => setShowAddVideo(!showAddVideo)}
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{showAddVideo ? 'Tutup Borang' : 'Tambah Video Baru'}</span>
                  </button>
                </div>

                {/* Form Add New Video */}
                {showAddVideo && (
                  <form onSubmit={handleCreateVideo} className="bg-slate-950 border border-slate-800 p-5 rounded-2xl space-y-4 text-xs font-sans">
                    <h4 className="text-sm font-bold text-amber-400 font-serif flex items-center gap-2">
                      <Tv className="w-4 h-4" />
                      <span>Borang Memuat Naik Video Baru</span>
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-slate-400 font-bold mb-1">Tajuk Video *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Panduan Hukum Izhar Halqi"
                          value={vidTitle}
                          onChange={(e) => setVidTitle(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 font-bold mb-1">Pautan YouTube (URL / Embed) *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. https://www.youtube.com/watch?v=... atau embed URL"
                          value={vidUrl}
                          onChange={(e) => setVidUrl(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 font-bold mb-1">Kategori Pembelajaran</label>
                        <select
                          value={vidCategory}
                          onChange={(e) => setVidCategory(e.target.value as any)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500 cursor-pointer"
                        >
                          <option value="Iqra & Asas">Iqra & Asas</option>
                          <option value="Tajwid & Makhraj">Tajwid & Makhraj</option>
                          <option value="Tahsin Al-Quran">Tahsin Al-Quran</option>
                          <option value="Hafazan & Surah">Hafazan & Surah</option>
                          <option value="Bimbingan Solat">Bimbingan Solat</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-slate-400 font-bold mb-1">Tahap Pelajar</label>
                        <select
                          value={vidLevel}
                          onChange={(e) => setVidLevel(e.target.value as any)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500 cursor-pointer"
                        >
                          <option value="Asas">Asas</option>
                          <option value="Pertengahan">Pertengahan</option>
                          <option value="Lanjutan">Lanjutan</option>
                          <option value="Semua Tahap">Semua Tahap</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-slate-400 font-bold mb-1">Nama Pengajar / Ustaz</label>
                        <input
                          type="text"
                          value={vidInstructor}
                          onChange={(e) => setVidInstructor(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 font-bold mb-1">Durasi Video (e.g. 15:30)</label>
                        <input
                          type="text"
                          value={vidDuration}
                          onChange={(e) => setVidDuration(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 font-bold mb-1">Rujukan Surah / Ayat (Pilihan)</label>
                        <input
                          type="text"
                          placeholder="e.g. Surah Al-Fatihah (Ayat 1-7)"
                          value={vidSurah}
                          onChange={(e) => setVidSurah(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 font-bold mb-1">Nota Ringkas Pelajar (Pilihan)</label>
                        <input
                          type="text"
                          placeholder="Tip atau hukum tajwid khusus..."
                          value={vidNotes}
                          onChange={(e) => setVidNotes(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-400 font-bold mb-1">Penerangan Ringkas Video</label>
                      <textarea
                        rows={2}
                        placeholder="Ringkasan kandungan video..."
                        value={vidDesc}
                        onChange={(e) => setVidDesc(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setShowAddVideo(false)}
                        className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-300 font-bold cursor-pointer"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold cursor-pointer"
                      >
                        Simpan Video
                      </button>
                    </div>
                  </form>
                )}

                {/* List of existing videos */}
                <div className="space-y-4">
                  {videos.map((vid) => (
                    <div key={vid.id} className="bg-slate-950 border border-slate-900 rounded-2xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs font-sans">
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="bg-amber-500/20 text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-500/30">
                            {vid.category}
                          </span>
                          <span className="bg-slate-900 text-slate-400 text-[10px] px-2 py-0.5 rounded">
                            Tahap: {vid.level}
                          </span>
                          <span className="text-slate-500 text-[10px]">⏱ {vid.duration}</span>
                        </div>

                        <h4 className="font-serif font-bold text-white text-sm">{vid.title}</h4>
                        <p className="text-slate-400 text-[11px] line-clamp-1">{vid.description}</p>
                        
                        <div className="flex items-center gap-3 text-[10px] text-slate-500">
                          <span>👤 {vid.instructor}</span>
                          {vid.surahReference && <span>📖 {vid.surahReference}</span>}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 w-full md:w-auto justify-end pt-2 md:pt-0 border-t md:border-t-0 border-slate-900">
                        <button
                          onClick={() => deleteVideo(vid.id)}
                          className="px-3 py-1.5 rounded-lg bg-red-950/40 border border-red-900/50 hover:bg-red-900/60 text-red-300 font-bold flex items-center gap-1 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Padam</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}


            {/* PANEL D: STATISTIK & INFAK */}
            {activeTab === 'statistik' && (
              <div className="space-y-6 animate-in fade-in duration-150">
                <div>
                  <h3 className="text-xl font-serif font-bold text-white">Statistik Paparan Utama</h3>
                  <p className="text-xs text-slate-400 mt-1">Ubah suai angka statistik yang dipaparkan dalam bahagian visual kelebihan DELTA AQSA.</p>
                </div>

                {/* Form to update stats */}
                <form onSubmit={handleUpdateStatSubmit} className="bg-slate-950 border border-slate-900 p-5 rounded-2xl space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5">Pelajar Aktif</label>
                      <input
                        type="number"
                        value={statStudents}
                        onChange={(e) => setStatStudents(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-850 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5">Tenaga Pengajar</label>
                      <input
                        type="number"
                        value={statTeachers}
                        onChange={(e) => setStatTeachers(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-850 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5">Sesi Mingguan</label>
                      <input
                        type="number"
                        value={statSessions}
                        onChange={(e) => setStatSessions(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-850 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-5 py-2.5 rounded-full text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Kemas Kini Statistik Laman Web
                  </button>
                </form>

                {/* Infak logs summary */}
                <div className="border-t border-slate-900 pt-6 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500 font-sans">Pangkalan Transaksi Infak Semasa</h4>
                  <p className="text-xs text-slate-400">Total Terkumpul: <span className="text-emerald-400 font-bold font-serif">RM {infakCurrent.toLocaleString('ms-MY')}</span> daripada sasaran bulanan RM {infakGoal.toLocaleString('ms-MY')}.</p>
                  
                  <div className="overflow-x-auto bg-slate-950 rounded-2xl border border-slate-900">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead className="bg-slate-900 text-slate-400 font-bold uppercase">
                        <tr>
                          <th className="px-4 py-3 font-sans">Penyumbang</th>
                          <th className="px-4 py-3 font-sans">Kategori</th>
                          <th className="px-4 py-3 font-sans">Sasaran</th>
                          <th className="px-4 py-3 text-right font-sans">Jumlah (RM)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-900 text-slate-300">
                        {infakTransactions.map(tx => (
                          <tr key={tx.id} className="hover:bg-slate-900/60 transition-colors">
                            <td className="px-4 py-2.5 font-semibold text-white">{tx.contributorName}</td>
                            <td className="px-4 py-2.5">{tx.type}</td>
                            <td className="px-4 py-2.5 text-slate-400">{tx.target || 'DELTA AQSA'}</td>
                            <td className="px-4 py-2.5 text-right font-sans font-bold text-amber-500">+ RM {tx.amount}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}

            {/* PANEL E: NOTIFIKASI & LOG */}
            {activeTab === 'notifikasi' && (
              <div className="space-y-6 animate-in fade-in duration-150">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-white">Log Notifikasi Sistem</h3>
                    <p className="text-xs text-slate-400 mt-1">Senarai mesej pengesahan automatik kepada pendaftar dan notifikasi kemasukan baru kepada admin.</p>
                  </div>
                  {notifications.length > 0 && (
                    <button
                      onClick={clearNotifications}
                      className="text-stone-400 hover:text-white text-xs underline cursor-pointer"
                    >
                      Kosongkan Log
                    </button>
                  )}
                </div>

                <div className="space-y-2.5">
                  {notifications.map(notif => (
                    <div 
                      key={notif.id}
                      className={`p-4 rounded-xl border flex gap-3.5 ${
                        notif.type === 'pendaftaran' 
                          ? 'bg-emerald-950/20 border-emerald-900/55 text-slate-200' 
                          : (notif.type === 'infak' ? 'bg-amber-950/20 border-amber-900/55 text-slate-200' : 'bg-slate-950 border-slate-900 text-slate-300')
                      }`}
                    >
                      <div className="w-2 h-2 rounded-full bg-amber-400 shrink-0 mt-1.5" />
                      <div className="text-xs space-y-1">
                        <div className="flex justify-between items-baseline gap-4">
                          <span className="font-bold text-white">{notif.title}</span>
                          <span className="text-[10px] text-stone-500 shrink-0">{notif.time}</span>
                        </div>
                        <p className="text-stone-400 leading-relaxed">{notif.message}</p>
                        
                        {/* Simulation indicator */}
                        {notif.type === 'pendaftaran' && (
                          <span className="inline-block mt-1 text-[9px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-900/45">
                            ✓ Simulasi SMS & WhatsApp Pengesahan Dihantar ke Pendaftar
                          </span>
                        )}
                        {notif.type === 'infak' && (
                          <span className="inline-block mt-1 text-[9px] bg-amber-950 text-amber-400 px-2 py-0.5 rounded border border-amber-900/45">
                            ✓ Simulasi Resit Pelepasan Cukai Diemelkan ke Penyumbang
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
