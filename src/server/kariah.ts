import { desc, eq } from 'drizzle-orm';
import { getDb } from '../../db';
import { announcements, members } from '../../db/schema';
import type { Announcement, Member } from '../kariah';

export interface KariahData {
  members: Member[];
  announcements: Announcement[];
  fromDb: boolean;
}

const toAnnouncement = (r: typeof announcements.$inferSelect): Announcement => ({
  id: r.id,
  title: r.title,
  body: r.body,
  published: r.published === 1,
  createdAt: r.createdAt,
});

/** Untuk /admin: semua ahli dan semua pengumuman. */
export async function loadKariah(): Promise<KariahData> {
  const db = getDb();
  if (!db) return { members: [], announcements: [], fromDb: false };
  try {
    const [m, a] = await Promise.all([
      db.select().from(members).orderBy(desc(members.id)),
      db.select().from(announcements).orderBy(desc(announcements.id)),
    ]);
    return {
      members: m.map(({ id, name, address, phone, email, createdAt }) => ({ id, name, address, phone, email, createdAt })),
      announcements: a.map(toAnnouncement),
      fromDb: true,
    };
  } catch (error) {
    console.error('Gagal baca ahli kariah', error);
    return { members: [], announcements: [], fromDb: false };
  }
}

/** Untuk laman utama: pengumuman terbaru yang dipaparkan sahaja. */
export async function loadPublicAnnouncements(limit = 3): Promise<Announcement[]> {
  const db = getDb();
  if (!db) return [];
  try {
    const rows = await db
      .select()
      .from(announcements)
      .where(eq(announcements.published, 1))
      .orderBy(desc(announcements.id))
      .limit(limit);
    return rows.map(toAnnouncement);
  } catch (error) {
    console.error('Gagal baca pengumuman', error);
    return [];
  }
}
