import { asc, desc, eq } from 'drizzle-orm';
import { cached } from './publicCache';
import { getDb } from '../../db';
import { openClasses } from '../../db/schema';
import type { OpenClass } from '../kelasDibuka';

export interface KelasDibukaData {
  items: OpenClass[];
  /** true bila data datang dari pangkalan data (boleh diurus di /admin). */
  fromDb: boolean;
}

const toItem = (r: typeof openClasses.$inferSelect): OpenClass => ({
  id: r.id,
  title: r.title,
  details: r.details,
  slots: r.slots,
  note: r.note,
  published: r.published === 1,
});

/** Senarai kelas dibuka. Laman utama hanya ambil yang dipaparkan. */
export async function loadKelasDibuka(onlyPublished = false): Promise<KelasDibukaData> {
  const db = getDb();
  if (!db) return { items: [], fromDb: false };
  try {
    const query = db.select().from(openClasses);
    const rows = await (onlyPublished ? query.where(eq(openClasses.published, 1)) : query).orderBy(
      asc(openClasses.sortOrder),
      desc(openClasses.id),
    );
    return { items: rows.map(toItem), fromDb: true };
  } catch (error) {
    console.error('Gagal baca kelas dibuka', error);
    return { items: [], fromDb: false };
  }
}

/** Untuk halaman awam: kelas yang dipaparkan sahaja, melalui cache (lihat publicCache.ts). */
export const loadKelasDibukaCached = () => cached('kelas-dibuka', () => loadKelasDibuka(true), (d) => d.fromDb);
