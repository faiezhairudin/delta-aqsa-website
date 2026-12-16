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
