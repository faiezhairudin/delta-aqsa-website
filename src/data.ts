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

// E-mel sebenar pusat (disahkan oleh Faiz, 10 Dis 2026)
export const CENTRE_EMAIL = 'deltaaqsar@gmail.com';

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
 * Tabung infak, setiap satu dengan DuitNow QR Bank Islam sendiri (dari Faiz, 18 Dis 2026).
 * Semua QR atas nama SURAU AR-RAWDHAH. `card` = kad penuh untuk disimpan, `code` = kod QR sahaja untuk paparan.
 * Untuk tambah tabung baru: letak gambar dalam public/ dan tambah satu baris di sini.
 */
export type InfakFund = {
  id: string;
  label: string;
  qrName: string;
  purpose: string;
  card: string;
  code: string;
};

export const INFAK_FUNDS: InfakFund[] = [
  {
    id: 'asatizah',
    label: 'Gaji guru & staf',
    qrName: 'Tabung Asatizah Delta Aq SAR',
    purpose: 'Gaji bulanan asatizah dan staf yang mengajar di DELTA AQ SAR.',
    card: '/qr-tabung-asatizah.jpg',
    code: '/qr-tabung-asatizah-kod.png',
  },
  {
    id: 'surau',
    label: 'Surau Ar-Rawdhah',
    qrName: 'Surau Ar-Rawdhah, Seksyen 30',
    purpose: 'Elektrik, bil dan penyelenggaraan surau tempat kelas berjalan.',
    card: '/qr-surau-ar-rawdhah.jpg',
    code: '/qr-surau-ar-rawdhah-kod.png',
  },
  {
    id: 'ramadhan',
    label: 'Ihya Ramadhan',
    qrName: 'Ihya Ramadhan 1448H',
    purpose: 'Program dan juadah sepanjang Ramadhan di Surau Ar-Rawdhah.',
    card: '/qr-ihya-ramadhan.jpg',
    code: '/qr-ihya-ramadhan-kod.png',
  },
  {
    id: 'delta-ilmu',
    label: 'Pusat pengajian',
    qrName: 'Delta Ilmu Aq SAR',
    purpose: 'Belanja umum pusat pengajian: kelas, bahan dan aktiviti ilmu.',
    card: '/qr-delta-ilmu.jpg',
    code: '/qr-delta-ilmu-kod.png',
  },
];

export const INFAK_QR_RECIPIENT = 'SURAU AR-RAWDHAH';

export const formatRM = (n: number) => `RM${n.toLocaleString('en-MY')}`;

// ---------- Jadual kelas ----------
// Sumber: "Jadual Pengajian Keseluruhan" Surau Ar-Rawdhah / DELTA AQ SAR (dari Faiz, 10 Dis 2026).
// Jadual sebenar kini diurus di dashboard /admin dan disimpan dalam pangkalan data.
// Senarai di bawah ialah salinan asal, dipakai hanya jika pangkalan data tiada.

export const DAYS = ['Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu', 'Ahad'] as const;
export type Day = (typeof DAYS)[number];

/** Pilihan warna untuk jenis kelas (dipilih di dashboard admin). */
export const SUBJECT_COLORS = {
  emerald: { label: 'Hijau', className: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
  amber: { label: 'Kuning', className: 'bg-amber-100 text-amber-900 border-amber-300' },
  sky: { label: 'Biru', className: 'bg-sky-100 text-sky-900 border-sky-300' },
  rose: { label: 'Merah jambu', className: 'bg-rose-100 text-rose-900 border-rose-300' },
  violet: { label: 'Ungu', className: 'bg-violet-100 text-violet-900 border-violet-300' },
  orange: { label: 'Oren', className: 'bg-orange-100 text-orange-900 border-orange-300' },
  teal: { label: 'Hijau laut', className: 'bg-teal-100 text-teal-900 border-teal-300' },
  stone: { label: 'Kelabu', className: 'bg-stone-100 text-stone-900 border-stone-300' },
} as const;
export type ColorKey = keyof typeof SUBJECT_COLORS;

export const colorClass = (key: string) =>
  (SUBJECT_COLORS[key as ColorKey] ?? SUBJECT_COLORS.stone).className;

export interface Subject {
  id: string;
  name: string;
  color: string; // kunci SUBJECT_COLORS
}

/**
 * Jenis kelas asal. Selepas pangkalan data dihidupkan, jenis kelas diurus di /admin
 * dan senarai ini hanya dipakai jika pangkalan data tiada.
 */
export const DEFAULT_SUBJECTS: Subject[] = [
  { id: 'talaqqi', name: 'Talaqqi Bersanad', color: 'emerald' },
  { id: 'tahsin', name: 'Tashih & Tahsin Al-Quran', color: 'amber' },
  { id: 'hafazan', name: 'Hafazan Al-Quran', color: 'sky' },
  { id: 'arabPraAsas', name: 'Kursus Pra-Asas Bahasa Arab', color: 'rose' },
  { id: 'arabLanjutan', name: 'Kursus Lanjutan Bahasa Arab', color: 'rose' },
  { id: 'maknaSurah', name: 'Memahami & Menghayati Makna Surah Hafazan', color: 'violet' },
];
export type SubjectId = string;

export interface ClassItem {
  id?: number;
  subject: SubjectId;
  teacher: string;
  day: Day;
  start: string; // 'HH:MM' 24 jam
  end: string;
}

const c = (day: Day, start: string, end: string, subject: SubjectId, teacher: string): ClassItem => ({
  day,
  start,
  end,
  subject,
  teacher,
});

/** Jadual asal. Selepas pangkalan data dihidupkan, jadual diurus di /admin. */
export const CLASSES: ClassItem[] = [
  // Isnin
  c('Isnin', '10:00', '12:00', 'talaqqi', 'Ust Aqram'),
  c('Isnin', '14:30', '16:30', 'tahsin', 'Cg Norizan'),
  c('Isnin', '20:00', '22:00', 'talaqqi', 'Cg Hafiz'),
  c('Isnin', '20:00', '22:00', 'talaqqi', 'Ust Fathi'),
  c('Isnin', '20:00', '22:00', 'tahsin', 'Ust Atiqah'),
  c('Isnin', '20:00', '22:00', 'tahsin', 'Ust Wirda'),
  // Selasa
  c('Selasa', '10:00', '12:00', 'talaqqi', 'Ust Fathi'),
  c('Selasa', '20:00', '22:30', 'arabLanjutan', 'Ust Fidak'),
  c('Selasa', '20:00', '22:30', 'maknaSurah', 'Ust Zainab'),
  // Rabu
  c('Rabu', '14:00', '16:30', 'tahsin', 'Cg Zubir'),
  c('Rabu', '14:00', '16:30', 'tahsin', 'Cg Norsham'),
  c('Rabu', '20:00', '22:00', 'tahsin', 'Cg Hasyim'),
  c('Rabu', '20:00', '22:00', 'tahsin', 'Cg Abdullah'),
  c('Rabu', '20:00', '22:00', 'tahsin', 'Cg Radzib'),
  // Khamis
  c('Khamis', '09:00', '12:00', 'tahsin', 'Cg Norizan'),
  c('Khamis', '09:00', '12:00', 'talaqqi', 'Ust Aqram'),
  c('Khamis', '09:00', '12:00', 'talaqqi', 'Ust Fathi'),
  c('Khamis', '09:00', '12:00', 'hafazan', 'Ust Aaisyah'),
  c('Khamis', '20:00', '22:00', 'hafazan', 'Ust Zulfadhli'),
  // Sabtu
  c('Sabtu', '09:00', '11:00', 'arabPraAsas', 'Ust Rasydan'),
  // Ahad
  c('Ahad', '09:00', '11:00', 'tahsin', 'Cg Norsham'),
  c('Ahad', '09:00', '11:00', 'tahsin', 'Cg Puziah'),
  c('Ahad', '09:00', '11:00', 'talaqqi', 'Ust Aqram'),
  c('Ahad', '09:00', '11:00', 'hafazan', "Ust Mun'im"),
  c('Ahad', '09:00', '11:00', 'hafazan', 'Ust Nadhiroh'),
  c('Ahad', '11:00', '13:00', 'hafazan', "Ust Mun'im"),
  c('Ahad', '11:00', '13:00', 'hafazan', 'Ust Nadhiroh'),
  c('Ahad', '20:00', '22:00', 'tahsin', 'Cg Hasyim'),
];

export const SESSIONS = ['Pagi', 'Tengah Hari & Petang', 'Malam'] as const;
export type Session = (typeof SESSIONS)[number];

export const SESSION_HINT: Record<Session, string> = {
  Pagi: '9 pagi – 12 tengah hari',
  'Tengah Hari & Petang': '11 pagi – 4.30 petang',
  Malam: '8 – 10 malam (Selasa hingga 10.30)',
};

export const sessionOf = (cls: Pick<ClassItem, 'start'>): Session => {
  const h = parseInt(cls.start.slice(0, 2), 10);
  if (h < 11) return 'Pagi';
  if (h < 19) return 'Tengah Hari & Petang';
  return 'Malam';
};

/** '14:00' -> '2.00 ptg' */
export const formatTime = (t: string) => {
  const [hStr, m] = t.split(':');
  const h = parseInt(hStr, 10);
  const h12 = h % 12 === 0 ? 12 : h % 12;
  const suffix = h < 12 ? 'pg' : h < 13 ? 'tgh' : h < 19 ? 'ptg' : 'mlm';
  return `${h12}.${m} ${suffix}`;
};

export const formatRange = (cls: Pick<ClassItem, 'start' | 'end'>) =>
  `${formatTime(cls.start)} – ${formatTime(cls.end)}`;

/** Kumpul kelas ikut masa yang sama: [{ start, end, items }] */
export const groupByTime = (items: ClassItem[]) => {
  const map = new Map<string, { start: string; end: string; items: ClassItem[] }>();
  for (const it of items) {
    const key = `${it.start}-${it.end}`;
    if (!map.has(key)) map.set(key, { start: it.start, end: it.end, items: [] });
    map.get(key)!.items.push(it);
  }
  return [...map.values()].sort((a, b) => a.start.localeCompare(b.start));
};

// ---------- Gambar ----------

/**
 * Gambar sebenar aktiviti kelas. Letak fail dalam folder `public/gambar/`
 * dan tambah di sini, contoh: { src: '/gambar/kelas-1.jpg', caption: 'Kelas tahsin dewasa' }.
 * Gambar pertama dipaparkan di bahagian atas laman. Bahagian galeri hanya muncul bila ada gambar.
 */
export const PHOTOS: { src: string; caption: string }[] = [];

// Profil pusat: dipaparkan di hero halaman utama.
export const PENGERUSI = {
  name: 'Ustaz Rusdi Alias',
  role: 'Pengerusi',
  portrait: '/pusat-pengajian/ustaz-rusdi-alias-portrait.webp',
};

export const VISI =
  'Melahirkan generasi yang faham dan menghayati Al-Quran melalui manhaj penguasaan bahasa dan ilmu syara’ yang berdisiplin, ke arah pembentukan masyarakat berilmu, beradab dan hidup berpandukan wahyu.';

export const MISI = [
  'Menyediakan pengajian al-Quran dan ilmu syarak secara tersusun, berperingkat dan berpandukan sumber muktabar serta bimbingan guru yang berkelayakan.',
  'Membentuk insan berilmu yang beradab, berdisiplin serta menghayati dan mengamalkan ilmu Al-Quran dalam kehidupan seharian.',
  'Menyebarluaskan ilmu dan membimbing masyarakat melalui pendidikan serta khidmat komuniti ke arah kehidupan berpandukan wahyu.',
];
