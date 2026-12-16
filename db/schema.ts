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
