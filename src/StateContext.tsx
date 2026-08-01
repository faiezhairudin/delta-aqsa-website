"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Program, ClassSchedule, Registration, InfakTransaction, NotificationLog, VideoLesson } from './types';
import { INITIAL_PROGRAMS, INITIAL_CLASSES, INITIAL_VIDEOS } from './data';

interface StateContextType {
  programs: Program[];
  classes: ClassSchedule[];
  registrations: Registration[];
  infakTransactions: InfakTransaction[];
  notifications: NotificationLog[];
  videos: VideoLesson[];
  infakGoal: number;
  infakCurrent: number;
  stats: {
    programsCount: number;
    studentsCount: number;
    teachersCount: number;
    sessionsCount: number;
  };
  isAdminMode: boolean;
  setAdminMode: (mode: boolean) => void;
  
  // State Mutators
  addRegistration: (reg: Omit<Registration, 'id' | 'date' | 'status' | 'paymentStatus'>) => Registration;
  updateRegistrationStatus: (id: string, status: Registration['status']) => void;
  updateRegistrationPayment: (id: string, status: Registration['paymentStatus']) => void;
  deleteRegistration: (id: string) => void;
  
  addInfak: (contributorName: string, amount: number, type: 'Sekali' | 'Bulanan' | 'Taja', target?: string) => void;
  updateProgram: (id: string, updated: Partial<Program>) => void;
  updateClassSchedule: (id: string, updated: Partial<ClassSchedule>) => void;
  addClassSchedule: (newClass: Omit<ClassSchedule, 'id' | 'filled'>) => void;
  deleteClassSchedule: (id: string) => void;
  updateStats: (updated: { studentsCount?: number; teachersCount?: number; sessionsCount?: number }) => void;
  
  // Video Mutators
  addVideo: (video: Omit<VideoLesson, 'id'>) => void;
  updateVideo: (id: string, updated: Partial<VideoLesson>) => void;
  deleteVideo: (id: string) => void;

  // Payment gateway simulation trigger

  activePayment: {
    type: 'registration' | 'infak';
    amount: number;
    itemName: string;
    payloadId: string; // registrationId or infak type
    metadata?: any;
  } | null;
  triggerPayment: (payment: { type: 'registration' | 'infak'; amount: number; itemName: string; payloadId: string; metadata?: any } | null) => void;
  completePayment: () => void;
  
  // Notifications
  addNotification: (title: string, message: string, type: 'pendaftaran' | 'infak' | 'sistem') => void;
  clearNotifications: () => void;
}

const StateContext = createContext<StateContextType | undefined>(undefined);

export const StateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAdminMode, setAdminMode] = useState<boolean>(false);
  const getStoredValue = (key: string) =>
    typeof window === 'undefined' ? null : localStorage.getItem(key);
  
  // State variables synchronized with LocalStorage
  const [programs, setPrograms] = useState<Program[]>(() => {
    const saved = getStoredValue('delta_aqsa_programs');
    return saved ? JSON.parse(saved) : INITIAL_PROGRAMS;
  });

  const [classes, setClasses] = useState<ClassSchedule[]>(() => {
    const saved = getStoredValue('delta_aqsa_classes');
    return saved ? JSON.parse(saved) : INITIAL_CLASSES;
  });

  const [registrations, setRegistrations] = useState<Registration[]>(() => {
    const saved = getStoredValue('delta_aqsa_registrations');
    return saved ? JSON.parse(saved) : [];
  });

  const [infakTransactions, setInfakTransactions] = useState<InfakTransaction[]>(() => {
    const saved = getStoredValue('delta_aqsa_infak_transactions');
    return saved ? JSON.parse(saved) : [
      { id: 'tx-1', contributorName: 'Hamba Allah', amount: 100, type: 'Sekali', target: 'Penyelenggaraan premis', date: '2026-07-10T10:00:00Z' },
      { id: 'tx-2', contributorName: 'Syuhaimi Sidek', amount: 50, type: 'Bulanan', target: 'Sahabat DELTA AQSA', date: '2026-07-12T14:30:00Z' },
      { id: 'tx-3', contributorName: 'Puan Fatimah', amount: 250, type: 'Taja', target: 'Taja kerusi dan meja', date: '2026-07-13T09:15:00Z' }
    ];
  });

  const [notifications, setNotifications] = useState<NotificationLog[]>(() => {
    const saved = getStoredValue('delta_aqsa_notifications');
    return saved ? JSON.parse(saved) : [
      { id: 'notif-1', title: 'Portal Sedia', message: 'Selamat datang ke portal rasmi DELTA AQSA!', time: 'Kini', type: 'sistem', read: false }
    ];
  });

  const [videos, setVideos] = useState<VideoLesson[]>(() => {
    const saved = getStoredValue('delta_aqsa_videos');
    return saved ? JSON.parse(saved) : INITIAL_VIDEOS;
  });

  const [infakGoal] = useState<number>(8000);

  const [infakCurrent, setInfakCurrent] = useState<number>(() => {
    const saved = getStoredValue('delta_aqsa_infak_current');
    return saved ? Number(saved) : 3250;
  });

  const [stats, setStats] = useState(() => {
    const saved = getStoredValue('delta_aqsa_stats');
    return saved ? JSON.parse(saved) : {
      programsCount: 4,
      studentsCount: 142,
      teachersCount: 6,
      sessionsCount: 18
    };
  });

  const [activePayment, triggerPayment] = useState<StateContextType['activePayment']>(null);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('delta_aqsa_programs', JSON.stringify(programs));
  }, [programs]);

  useEffect(() => {
    localStorage.setItem('delta_aqsa_classes', JSON.stringify(classes));
  }, [classes]);

  useEffect(() => {
    localStorage.setItem('delta_aqsa_registrations', JSON.stringify(registrations));
  }, [registrations]);

  useEffect(() => {
    localStorage.setItem('delta_aqsa_infak_transactions', JSON.stringify(infakTransactions));
  }, [infakTransactions]);

  useEffect(() => {
    localStorage.setItem('delta_aqsa_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('delta_aqsa_videos', JSON.stringify(videos));
  }, [videos]);

  useEffect(() => {
    localStorage.setItem('delta_aqsa_infak_current', infakCurrent.toString());
  }, [infakCurrent]);


  useEffect(() => {
    localStorage.setItem('delta_aqsa_stats', JSON.stringify(stats));
  }, [stats]);

  // Helper to append a system notification
  const addNotification = (title: string, message: string, type: 'pendaftaran' | 'infak' | 'sistem') => {
    const newNotif: NotificationLog = {
      id: `notif-${Date.now()}`,
      title,
      message,
      time: new Date().toLocaleTimeString('ms-MY', { hour: '2-digit', minute: '2-digit' }),
      type,
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  // State Mutators
  const addRegistration = (reg: Omit<Registration, 'id' | 'date' | 'status' | 'paymentStatus'>) => {
    const newReg: Registration = {
      ...reg,
      id: `reg-${Date.now()}`,
      date: new Date().toLocaleDateString('ms-MY', { day: 'numeric', month: 'long', year: 'numeric' }),
      status: 'Baru',
      paymentStatus: 'Belum Dibayar'
    };
    
    setRegistrations(prev => [newReg, ...prev]);

    // Send admin notification
    addNotification(
      'Pendaftaran Pelajar Baru',
      `Pendaftaran diterima daripada ${reg.parentName || reg.studentName} untuk ${programs.find(p => p.id === reg.programId)?.title || 'Program Al-Quran'}.`,
      'pendaftaran'
    );

    return newReg;
  };

  const updateRegistrationStatus = (id: string, status: Registration['status']) => {
    setRegistrations(prev => prev.map(reg => reg.id === id ? { ...reg, status } : reg));
    addNotification('Status Dikemaskini', `Pendaftaran ID ${id} kini bertukar status kepada ${status}.`, 'sistem');
  };

  const updateRegistrationPayment = (id: string, paymentStatus: Registration['paymentStatus']) => {
    setRegistrations(prev => prev.map(reg => {
      if (reg.id === id) {
        // If updating to Selesai, we also increase filled state in the selected class
        if (paymentStatus === 'Selesai' && reg.paymentStatus !== 'Selesai') {
          // Increment filled count
          setClasses(cls => cls.map(c => {
            if (c.id === reg.scheduleId) {
              const newFilled = Math.min(c.capacity, c.filled + 1);
              const status = newFilled >= c.capacity ? 'Penuh' : (newFilled >= c.capacity - 2 ? 'Hampir Penuh' : 'Dibuka');
              return { ...c, filled: newFilled, status };
            }
            return c;
          }));
        }
        return { ...reg, paymentStatus };
      }
      return reg;
    }));
  };

  const deleteRegistration = (id: string) => {
    const regToDelete = registrations.find(r => r.id === id);
    if (regToDelete && regToDelete.paymentStatus === 'Selesai') {
      // Decrement class slots
      setClasses(cls => cls.map(c => {
        if (c.id === regToDelete.scheduleId) {
          const newFilled = Math.max(0, c.filled - 1);
          const status = newFilled >= c.capacity ? 'Penuh' : (newFilled >= c.capacity - 2 ? 'Hampir Penuh' : 'Dibuka');
          return { ...c, filled: newFilled, status };
        }
        return c;
      }));
    }
    setRegistrations(prev => prev.filter(reg => reg.id !== id));
  };

  const addInfak = (contributorName: string, amount: number, type: 'Sekali' | 'Bulanan' | 'Taja', target?: string) => {
    const cleanName = contributorName.trim() || 'Hamba Allah';
    const newTx: InfakTransaction = {
      id: `tx-${Date.now()}`,
      contributorName: cleanName,
      amount,
      type,
      target: target || (type === 'Bulanan' ? 'Sahabat DELTA AQSA' : 'Sumbangan Am'),
      date: new Date().toISOString()
    };
    
    setInfakTransactions(prev => [newTx, ...prev]);
    setInfakCurrent(prev => prev + amount);
    
    addNotification(
      'Infak Diterima!',
      `${cleanName} telah menyumbang RM${amount} secara ${type === 'Bulanan' ? 'Bulanan' : 'Sekali'} untuk ${target || 'DELTA AQSA'}.`,
      'infak'
    );
  };

  const updateProgram = (id: string, updated: Partial<Program>) => {
    setPrograms(prev => prev.map(p => p.id === id ? { ...p, ...updated } : p));
    addNotification('Program Dikemaskini', `Maklumat program ${updated.title || id} telah dikemaskini.`, 'sistem');
  };

  const updateClassSchedule = (id: string, updated: Partial<ClassSchedule>) => {
    setClasses(prev => prev.map(c => {
      if (c.id === id) {
        const merged = { ...c, ...updated };
        // Recalculate status based on new capacity/filled values
        const filled = merged.filled;
        const capacity = merged.capacity;
        let status: 'Dibuka' | 'Hampir Penuh' | 'Penuh' = 'Dibuka';
        if (filled >= capacity) status = 'Penuh';
        else if (filled >= capacity - 2) status = 'Hampir Penuh';
        return { ...merged, status };
      }
      return c;
    }));
    addNotification('Jadual Kelas Dikemaskini', `Maklumat kelas ${updated.className || id} telah berjaya dikemaskini.`, 'sistem');
  };

  const addClassSchedule = (newClass: Omit<ClassSchedule, 'id' | 'filled'>) => {
    const id = `class-${Date.now()}`;
    const formattedClass: ClassSchedule = {
      ...newClass,
      id,
      filled: 0,
      status: 'Dibuka'
    };
    setClasses(prev => [...prev, formattedClass]);
    addNotification('Kelas Baru Ditambah', `Kelas "${newClass.className}" telah didaftarkan ke jadual pengajian.`, 'sistem');
  };

  const deleteClassSchedule = (id: string) => {
    setClasses(prev => prev.filter(c => c.id !== id));
    addNotification('Kelas Dibuang', `Jadual kelas ID ${id} telah dipadamkan.`, 'sistem');
  };

  const updateStats = (updated: { studentsCount?: number; teachersCount?: number; sessionsCount?: number }) => {
    setStats(prev => ({
      ...prev,
      ...updated
    }));
    addNotification('Statistik Dikemaskini', 'Statistik operasi DELTA AQSA telah dikemaskini.', 'sistem');
  };

  const addVideo = (video: Omit<VideoLesson, 'id'>) => {
    const newVideo: VideoLesson = {
      ...video,
      id: `vid-${Date.now()}`
    };
    setVideos(prev => [newVideo, ...prev]);
    addNotification('Video Pembelajaran Ditambah', `Video "${video.title}" kini sedia ditonton pelajar online.`, 'sistem');
  };

  const updateVideo = (id: string, updated: Partial<VideoLesson>) => {
    setVideos(prev => prev.map(v => v.id === id ? { ...v, ...updated } : v));
    addNotification('Video Dikemaskini', `Maklumat video ID ${id} telah dikemaskini.`, 'sistem');
  };

  const deleteVideo = (id: string) => {
    setVideos(prev => prev.filter(v => v.id !== id));
    addNotification('Video Dipadam', `Video ID ${id} telah dikeluarkan daripada pustaka.`, 'sistem');
  };

  const completePayment = () => {

    if (!activePayment) return;
    
    if (activePayment.type === 'registration') {
      updateRegistrationPayment(activePayment.payloadId, 'Selesai');
      const reg = registrations.find(r => r.id === activePayment.payloadId);
      if (reg) {
        addNotification(
          'Pembayaran Yuran Berjaya',
          `Yuran pendaftaran RM${activePayment.amount} untuk ${reg.studentName} disahkan melalui Gerbang Pembayaran.`,
          'sistem'
        );
      }
    } else if (activePayment.type === 'infak') {
      const { name, type, target } = activePayment.metadata || {};
      addInfak(name, activePayment.amount, type, target);
    }
    
    triggerPayment(null);
  };

  return (
    <StateContext.Provider value={{
      programs,
      classes,
      registrations,
      infakTransactions,
      notifications,
      videos,
      infakGoal,
      infakCurrent,
      stats,
      isAdminMode,
      setAdminMode,
      addRegistration,
      updateRegistrationStatus,
      updateRegistrationPayment,
      deleteRegistration,
      addInfak,
      updateProgram,
      updateClassSchedule,
      addClassSchedule,
      deleteClassSchedule,
      updateStats,
      addVideo,
      updateVideo,
      deleteVideo,
      activePayment,

      triggerPayment,
      completePayment,
      addNotification,
      clearNotifications
    }}>
      {children}
    </StateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(StateContext);
  if (!context) {
    throw new Error('useAppState must be used within a StateProvider');
  }
  return context;
};
