/** Halaman-halaman laman. Setiap satu ada pautan sendiri supaya senang dikongsi. */
/** 'kiblat' ada halaman sendiri tetapi tidak dalam menu (dibuka dari bahagian waktu solat). */
export type PageId = 'utama' | 'infak' | 'jadual' | 'kelas-dibuka' | 'daftar' | 'juara' | 'kiblat';

export const PAGES: { id: PageId; href: string; label: string; tab: string }[] = [
  { id: 'utama', href: '/', label: 'Utama', tab: 'Utama' },
  { id: 'infak', href: '/infak', label: 'Infak', tab: 'Infak' },
  { id: 'jadual', href: '/jadual', label: 'Jadual Kelas', tab: 'Jadual' },
  { id: 'kelas-dibuka', href: '/kelas-dibuka', label: 'Kelas Dibuka', tab: 'Kelas Dibuka' },
  { id: 'daftar', href: '/daftar', label: 'Daftar Kariah', tab: 'Daftar' },
  { id: 'juara', href: '/juara', label: 'Juara Kongsi', tab: 'Juara' },
];

export const SITE_NAME = 'DELTA AQ SAR';
