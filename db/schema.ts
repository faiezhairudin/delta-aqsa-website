import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

/** Jenis kelas / aktiviti, contoh "Talaqqi Bersanad". */
export const subjects = sqliteTable('subjects', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  /** Kunci warna dari SUBJECT_COLORS dalam src/data.ts. */
  color: text('color').notNull().default('emerald'),
  sortOrder: integer('sort_order').notNull().default(0),
});

/** Satu kelas mingguan: hari, masa, jenis kelas dan guru. */
export const classes = sqliteTable('classes', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  subjectId: text('subject_id').notNull().references(() => subjects.id, { onDelete: 'restrict' }),
  teacher: text('teacher').notNull(),
  day: text('day').notNull(),
  start: text('start').notNull(),
  end: text('end').notNull(),
});

/** Ahli kariah yang mendaftar melalui borang di laman utama. */
export const members = sqliteTable('members', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  address: text('address').notNull(),
  /** Nombor telefon dalam format 60xxxxxxxxx (untuk pautan WhatsApp). Unik supaya tiada daftar berganda. */
  phone: text('phone').notNull().unique(),
  email: text('email'),
  /** Masa (ISO) ahli bersetuju data peribadi disimpan (PDPA). */
  consentAt: text('consent_at').notNull(),
  createdAt: text('created_at').notNull(),
  /** Kod pautan kongsi peribadi (?ref=KOD) untuk game "Juara Kongsi". */
  refCode: text('ref_code').unique(),
  /** Ahli yang kongsi pautan yang membawa pendaftaran ini. */
  referredBy: integer('referred_by'),
  /** Berapa pelawat baru buka pautan kongsi ahli ini (sekali bagi setiap pelayar). */
  refVisits: integer('ref_visits').notNull().default(0),
});

/** Pengumuman / seruan bulanan yang dipaparkan di laman utama dan dihantar kepada ahli. */
export const announcements = sqliteTable('announcements', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  body: text('body').notNull(),
  /** 1 = dipaparkan di laman utama. */
  published: integer('published').notNull().default(1),
  createdAt: text('created_at').notNull(),
});

/**
 * Gambar galeri "Suasana kelas". Gambar disimpan terus dalam D1 sebagai data base64
 * (sudah dikecilkan di pelayar sebelum dimuat naik), jadi tiada storan fail lain diperlukan.
 */
export const photos = sqliteTable('photos', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  caption: text('caption').notNull().default(''),
  /** Jenis fail, contoh image/jpeg. */
  mime: text('mime').notNull(),
  /** Gambar besar (lebar maksimum ~1600px), base64. */
  image: text('image').notNull(),
  /** Gambar kecil untuk grid (lebar ~600px), base64. */
  thumb: text('thumb').notNull(),
  /** Nombor kecil dipaparkan dahulu. */
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: text('created_at').notNull(),
  /** Masa admin mengesahkan persetujuan ibu bapa atau penjaga. */
  parentConsentConfirmedAt: text('parent_consent_confirmed_at').notNull(),
});

/**
 * Kelas yang masih ada kekosongan dan sedang mencari pelajar ("Kelas dibuka").
 * Butiran dan slot ditulis satu baris satu perkara supaya mudah diubah di /admin.
 */
export const openClasses = sqliteTable('open_classes', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  /** Nama kelas, contoh "Hafazan Al-Quran". */
  title: text('title').notNull(),
  /** Maklumat pengajian, satu baris satu perkara. */
  details: text('details').notNull().default(''),
  /** Slot yang masih kosong, satu baris satu slot. Contoh "Ahad 9.00 - 11.00 pagi · Kumpulan lelaki". */
  slots: text('slots').notNull(),
  /** Nota pendek, contoh "Pengajian PERCUMA". */
  note: text('note').notNull().default(''),
  /** 1 = dipaparkan di laman utama. */
  published: integer('published').notNull().default(1),
  /** Nombor kecil dipaparkan dahulu. */
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: text('created_at').notNull(),
});

/**
 * Siaran kuliah Surau Ar-Rawdhah dari Facebook (halaman /surau).
 * Admin tampal pautan video; baris terbaru dipaparkan di atas halaman.
 */
export const broadcasts = sqliteTable('broadcasts', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  /** Pautan video Facebook (sudah dikemaskan, contoh https://www.facebook.com/SurauArRawdhah/videos/123). */
  url: text('url').notNull(),
  /** Tajuk pendek, contoh "Kuliah Subuh: Tafsir Surah Yasin". */
  title: text('title').notNull().default(''),
  /** 1 = sedang live (label "Sedang Live" hilang sendiri selepas beberapa jam atau bila admin tamatkan). */
  live: integer('live').notNull().default(0),
  /** 1 = video tegak dari telefon (9:16). */
  vertical: integer('vertical').notNull().default(0),
  /** Masa siaran bermula (ISO). Menentukan "hari ini" atau "rakaman terakhir". */
  startedAt: text('started_at').notNull(),
  /** Masa admin tekan "Tamat live" (ISO). */
  endedAt: text('ended_at'),
  /** ID video Facebook bila diambil automatik melalui Graph API. */
  fbId: text('fb_id').unique(),
  /** 1 = dipadam admin. Siaran automatik disimpan tersembunyi supaya tidak diambil semula dari Facebook. */
  hidden: integer('hidden').notNull().default(0),
  createdAt: text('created_at').notNull(),
});

/**
 * Senarai rasmi ahli kariah Surau Ar-Rawdhah (dari senarai surau, bukan borang laman web).
 * Berasingan daripada `members` kerana ramai ahli keluarga berkongsi satu nombor,
 * tiada alamat, dan mereka tidak mendaftar sendiri melalui borang.
 */
export const surauKariah = sqliteTable('surau_kariah', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  /** Nombor giliran dalam senarai asal surau. */
  listNo: integer('list_no'),
  name: text('name').notNull(),
  /** Format 60xxxxxxxxx (untuk WhatsApp), atau null jika nombor asal tidak sah. */
  phone: text('phone'),
  /** Nombor kedua jika ada. */
  phoneAlt: text('phone_alt'),
  /** Nombor seperti tertulis dalam senarai asal. */
  phoneRaw: text('phone_raw').notNull().default(''),
  /** Nota admin, contoh "Semak nombor telefon". */
  note: text('note').notNull().default(''),
  /** Dari mana data ini, contoh "Senarai surau (Dis 2026)". */
  source: text('source').notNull().default(''),
  createdAt: text('created_at').notNull(),
});

/** Pelayar/telefon yang minta peringatan masuk waktu solat (Web Push). */
export const pushSubscriptions = sqliteTable('push_subscriptions', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  /** Alamat push yang diberi pelayar (unik bagi setiap pelayar). */
  endpoint: text('endpoint').notNull().unique(),
  /** Masa peringatan tahajud: '04:30', '05:00' atau kosong (tidak mahu). */
  tahajud: text('tahajud').notNull().default(''),
  /** Tidak digunakan lagi: tahajud sentiasa selawat (Faiz, 26 Dis 2026). Lajur dikekalkan supaya tiada migrasi. */
  tahajudIsi: text('tahajud_isi').notNull().default('zikir'),
  createdAt: text('created_at').notNull(),
});

/**
 * Tetapan dalaman ringkas (kunci-nilai). Contoh: kunci VAPID untuk Web Push yang dijana sendiri
 * kali pertama diperlukan, dan rekod waktu solat yang sudah dihantar peringatannya.
 */
export const settings = sqliteTable('settings', {
  key: text('key').primaryKey(),
  value: text('value').notNull(),
});
