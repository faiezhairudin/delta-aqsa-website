import { asc } from 'drizzle-orm';
import { getDb } from '../../db';
import { surauKariah } from '../../db/schema';
import type { SurauKariah } from '../kariah';

export interface SurauKariahData {
  rows: SurauKariah[];
  fromDb: boolean;
}

/** Untuk /admin: senarai rasmi ahli kariah Surau Ar-Rawdhah, ikut nombor senarai asal. */
export async function loadSurauKariah(): Promise<SurauKariahData> {
  const db = getDb();
  if (!db) return { rows: [], fromDb: false };
  try {
    const rows = await db.select().from(surauKariah).orderBy(asc(surauKariah.listNo), asc(surauKariah.id));
    return {
      rows: rows.map(({ id, listNo, name, phone, phoneAlt, phoneRaw, note }) => ({ id, listNo, name, phone, phoneAlt, phoneRaw, note })),
      fromDb: true,
    };
  } catch (error) {
    console.error('Gagal baca senarai kariah surau', error);
    return { rows: [], fromDb: false };
  }
}
