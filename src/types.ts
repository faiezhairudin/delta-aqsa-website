export interface Program {
  id: string;
  title: string;
  description: string;
  ageGroup: string;
  schedule: string;
  fee: number;
  capacity: number;
  filled: number;
  image: string;
}

export interface ClassSchedule {
  id: string;
  className: string;
  programId: string;
  teacherName: string;
  day: string;
  time: string;
  /** Bilik pengajian, contoh 'Bilik At-Thobari' */
  room?: string;
  level: string;
  ageGroup: string;
  capacity: number;
  filled: number;
  status: 'Dibuka' | 'Hampir Penuh' | 'Penuh';
}

export interface Instructor {
  id: string;
  name: string;
  role: string;
  experience: string;
  approach: string;
  programManaged: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  category: 'Kanak-Kanak' | 'Dewasa' | 'Ibu bapa' | 'Penyumbang';
  text: string;
  avatar: string;
  role: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Aktiviti Kelas' | 'Guru Mengajar' | 'Buku & Bahan' | 'Ruang Belajar' | 'Program Komuniti' | 'Majlis Khas';
  image: string;
}

export interface Registration {
  id: string;
  studentName: string;
  age: number;
  parentName: string;
  whatsapp: string;
  programId: string;
  currentLevel: string;
  scheduleId: string;
  notes: string;
  date: string;
  status: 'Baru' | 'Dihubungi' | 'Disahkan' | 'Dibatalkan';
  paymentStatus: 'Belum Dibayar' | 'Selesai';
  amountPaid?: number;
}

export interface InfakTransaction {
  id: string;
  contributorName: string;
  amount: number;
  type: 'Sekali' | 'Bulanan' | 'Taja';
  target?: string;
  date: string;
}

export interface NotificationLog {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'pendaftaran' | 'infak' | 'sistem';
  read: boolean;
}

export interface VideoLesson {
  id: string;
  title: string;
  description: string;
  category: 'Iqra & Asas' | 'Tajwid & Makhraj' | 'Tahsin Al-Quran' | 'Hafazan & Surah' | 'Bimbingan Solat';
  youtubeUrl: string;
  duration: string;
  instructor: string;
  level: 'Asas' | 'Pertengahan' | 'Lanjutan' | 'Semua Tahap';
  notes?: string;
  surahReference?: string;
}

