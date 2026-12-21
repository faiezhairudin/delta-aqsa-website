import { asc } from 'drizzle-orm';
import { cached } from './publicCache';
import { getDb } from '../../db';
import { classes, subjects } from '../../db/schema';
import { CLASSES, ClassItem, DAYS, Day, DEFAULT_SUBJECTS, Subject } from '../data';

export interface TimetableData {
  subjects: Subject[];
  classes: ClassItem[];
  /** true bila data datang dari pangkalan data (boleh diubah di /admin). */
  fromDb: boolean;
}

const fallback = (): TimetableData => ({ subjects: DEFAULT_SUBJECTS, classes: CLASSES, fromDb: false });

/** Baca jadual dari pangkalan data. Jika pangkalan data belum ada, guna jadual asal dalam data.ts. */
export async function loadTimetable(): Promise<TimetableData> {
  const db = getDb();
  if (!db) return fallback();
  try {
    const [subjectRows, classRows] = await Promise.all([
      db.select().from(subjects).orderBy(asc(subjects.sortOrder), asc(subjects.name)),
      db.select().from(classes).orderBy(asc(classes.start), asc(classes.id)),
    ]);
    return {
      subjects: subjectRows.map(({ id, name, color }) => ({ id, name, color })),
      classes: classRows
        .filter((r) => (DAYS as readonly string[]).includes(r.day))
        .map((r) => ({ id: r.id, subject: r.subjectId, teacher: r.teacher, day: r.day as Day, start: r.start, end: r.end })),
      fromDb: true,
    };
  } catch (error) {
    console.error('Gagal baca jadual dari pangkalan data', error);
    return fallback();
  }
}

/** Untuk halaman awam: jadual melalui cache (lihat publicCache.ts). */
export const loadTimetableCached = () => cached('jadual', loadTimetable, (d) => d.fromDb);
