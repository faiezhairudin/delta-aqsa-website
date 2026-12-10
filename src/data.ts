// =====================================================================
// Semua maklumat laman web ada di fail ini. Ubah di sini sahaja.
// =====================================================================

// ---------- Hubungi ----------

// Nombor telefon/WhatsApp sebenar pusat (disahkan oleh Faiz, Disember 2026)
export const CENTRE_PHONE = {
  display: '011-4962 7432',
  tel: '+601149627432',
  whatsapp: '601149627432',
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${CENTRE_PHONE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

// Lokasi sebenar pusat (dari profil Google "DELTA ILMU AQSAR")
export const CENTRE_LOCATION = {
  name: 'DELTA ILMU AQSAR',
  address: '6, Jalan Tanjung Dahan 30/16, Kampung Jalan Kebun, 40460 Shah Alam, Selangor',
  mapsUrl: 'https://share.google/d47aaVcjbX72WWFBj',
  embedUrl:
    'https://www.google.com/maps?q=' +
    encodeURIComponent('DELTA ILMU AQSAR, 6 Jalan Tanjung Dahan 30/16, Kampung Jalan Kebun, 40460 Shah Alam, Selangor') +
    '&output=embed',
  wazeUrl:
    'https://waze.com/ul?q=' +
    encodeURIComponent('6 Jalan Tanjung Dahan 30/16, Kampung Jalan Kebun, 40460 Shah Alam') +
    '&navigate=yes',
};

// ---------- Infak bulanan ----------

/** Keperluan belanja setiap bulan. */
export const INFAK_NEEDS = [
  {
    label: 'Gaji staf & guru',
    amount: 7000,
    note: 'Gaji bulanan tenaga pengajar dan staf DELTA AQ SAR.',
  },
  {
    label: 'Elektrik & bil Surau Ar-Rawdhah',
    amount: 3000,
    note: 'Anggaran RM3,000 hingga RM4,000 sebulan untuk elektrik dan bil surau tempat kelas berjalan.',
  },
];

export const INFAK_MONTHLY_TARGET = INFAK_NEEDS.reduce((sum, n) => sum + n.amount, 0);

/** Pilihan jumlah infak bulanan yang dipaparkan sebagai butang. */
export const INFAK_TIERS = [10, 30, 50, 100];

/**
 * Akaun bank untuk infak. BELUM DIISI.
 * Selagi kosong, laman web akan minta orang hubungi WhatsApp untuk butiran akaun.
 * Isi ketiga-tiga medan di bawah untuk paparkan akaun bank di laman web.
 */
export const INFAK_BANK = {
  bankName: '', // contoh: 'Bank Islam'
  accountName: '', // contoh: 'Pertubuhan DELTA AQ SAR'
  accountNumber: '', // contoh: '1234 5678 9012'
};

/**
 * DuitNow QR untuk infak terus. Kandungan QR sama dengan QR bank Surau Ar-Rawdhah di laman lama
 * (penerima: SURAU AR-RAWDHAH), dijana semula supaya jelas. Kosong = bahagian QR tidak dipaparkan.
 */
export const INFAK_QR = '/qr-infak-surau.png';
export const INFAK_QR_RECIPIENT = 'SURAU AR-RAWDHAH';

export const hasBankDetails = () =>
  Boolean(INFAK_BANK.bankName && INFAK_BANK.accountName && INFAK_BANK.accountNumber);

export const formatRM = (n: number) => `RM${n.toLocaleString('en-MY')}`;

// ---------- Jadual kelas ----------

export const DAYS = ['Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu', 'Ahad'] as const;
export type Day = (typeof DAYS)[number];

export interface Slot {
  day: Day;
  start: string; // 'HH:MM' 24 jam
  end: string;
  /** true = kelas sudah penuh (pendaftaran masuk senarai menunggu). */
  full?: boolean;
}

export interface Kelas {
  id: string;
  name: string;
  /** Subjek / guru. Kosong = belum dimaklumkan (tidak dipaparkan). */
  subject: string;
  slots: Slot[];
}

// Slot sebenar dari jadual bilik Surau Ar-Rawdhah (Disember 2026).
// Faiz sahkan semua slot ini kelas yang sudah PENUH. Jadual kelas baharu akan ditambah kemudian
// (tambah slot tanpa `full: true` untuk kelas yang masih dibuka).
// Subjek dan guru setiap kelas belum disahkan, jadi `subject` dibiarkan kosong.
export const KELAS: Kelas[] = [
  {
    id: 'thobari',
    name: 'At-Thobari',
    subject: '',
    slots: [
      { day: 'Isnin', start: '10:00', end: '13:00', full: true },
      { day: 'Isnin', start: '14:00', end: '18:00', full: true },
      { day: 'Isnin', start: '20:00', end: '23:00', full: true },
      { day: 'Selasa', start: '20:00', end: '23:00', full: true },
      { day: 'Rabu', start: '14:00', end: '17:00', full: true },
      { day: 'Rabu', start: '20:00', end: '23:00', full: true },
      { day: 'Khamis', start: '09:00', end: '12:00', full: true },
      { day: 'Khamis', start: '20:00', end: '23:00', full: true },
      { day: 'Sabtu', start: '09:00', end: '12:00', full: true },
      { day: 'Ahad', start: '09:00', end: '12:00', full: true },
    ],
  },
  {
    id: 'qurtubi',
    name: 'Al-Qurtubi',
    subject: '',
    slots: [
      { day: 'Isnin', start: '21:00', end: '00:00', full: true },
      { day: 'Selasa', start: '10:00', end: '13:00', full: true },
      { day: 'Rabu', start: '14:00', end: '18:00', full: true },
      { day: 'Rabu', start: '20:00', end: '23:00', full: true },
      { day: 'Khamis', start: '10:00', end: '13:00', full: true },
      { day: 'Sabtu', start: '09:00', end: '12:00', full: true },
      { day: 'Ahad', start: '09:00', end: '12:00', full: true },
      { day: 'Ahad', start: '20:00', end: '23:00', full: true },
    ],
  },
  {
    id: 'nawawi',
    name: 'An-Nawawi',
    subject: '',
    slots: [
      { day: 'Isnin', start: '20:00', end: '23:00', full: true },
      { day: 'Selasa', start: '20:00', end: '23:00', full: true },
      { day: 'Khamis', start: '10:00', end: '13:00', full: true },
      { day: 'Ahad', start: '09:00', end: '14:00', full: true },
    ],
  },
  {
    id: 'suyuti',
    name: 'As-Suyuti',
    subject: '',
    slots: [
      { day: 'Isnin', start: '20:00', end: '23:00', full: true },
      { day: 'Selasa', start: '20:00', end: '23:00', full: true },
      { day: 'Rabu', start: '20:00', end: '23:00', full: true },
      { day: 'Khamis', start: '09:00', end: '12:00', full: true },
      { day: 'Ahad', start: '09:00', end: '14:00', full: true },
    ],
  },
];

export type Session = 'Pagi' | 'Petang' | 'Malam';

export const sessionOf = (start: string): Session => {
  const h = parseInt(start.slice(0, 2), 10);
  if (h < 12) return 'Pagi';
  if (h < 19) return 'Petang';
  return 'Malam';
};

/** '14:00' -> '2.00 ptg' */
export const formatTime = (t: string) => {
  const [hStr, m] = t.split(':');
  const h = parseInt(hStr, 10);
  const h12 = h % 12 === 0 ? 12 : h % 12;
  const suffix = h === 0 ? 'mlm' : h < 12 ? 'pg' : h < 19 ? 'ptg' : 'mlm';
  return `${h12}.${m} ${suffix}`;
};

export const formatSlot = (s: Slot) => `${formatTime(s.start)} – ${formatTime(s.end)}`;

// ---------- Gambar ----------

/**
 * Gambar sebenar aktiviti kelas. Letak fail dalam folder `public/gambar/`
 * dan tambah di sini, contoh: { src: '/gambar/kelas-1.jpg', caption: 'Kelas tahsin dewasa' }.
 * Gambar pertama dipaparkan di bahagian atas laman. Bahagian galeri hanya muncul bila ada gambar.
 */
export const PHOTOS: { src: string; caption: string }[] = [];
