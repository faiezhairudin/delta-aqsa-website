/** Halaman-halaman laman. Setiap satu ada pautan sendiri supaya senang dikongsi. */
/**
 * 'kiblat', 'surau' dan 'waktu-solat' ada halaman sendiri tetapi tidak dalam menu atas
 * (waktu solat ada dalam tab bawah telefon):
 * kiblat dibuka dari bahagian waktu solat, surau dari logo Surau Ar-Rawdhah di menu atas.
 */
export type PageId = 'utama' | 'infak' | 'jadual' | 'kelas-dibuka' | 'daftar' | 'juara' | 'kiblat' | 'surau' | 'waktu-solat';

export const PAGES: { id: PageId; href: string; label: string; tab: string }[] = [
  { id: 'utama', href: '/', label: 'Utama', tab: 'Utama' },
  { id: 'infak', href: '/infak', label: 'Infak', tab: 'Infak' },
  { id: 'jadual', href: '/jadual', label: 'Jadual Kelas', tab: 'Jadual' },
  { id: 'kelas-dibuka', href: '/kelas-dibuka', label: 'Kelas Dibuka', tab: 'Kelas Dibuka' },
  { id: 'daftar', href: '/daftar', label: 'Daftar Kariah', tab: 'Daftar' },
  { id: 'juara', href: '/juara', label: 'Juara Kongsi', tab: 'Juara' },
];

export const SITE_NAME = 'DELTA AQ SAR';
