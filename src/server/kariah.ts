import { count, desc, eq, inArray, isNotNull, sql } from 'drizzle-orm';
import { getDb } from '../../db';
import { announcements, members } from '../../db/schema';
import { type Announcement, type LeaderRow, type Member, type MyShareStats, shortName } from '../kariah';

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
      members: m.map(({ id, name, address, phone, email, createdAt, refCode, referredBy, refVisits }) => ({
        id,
        name,
        address,
        phone,
        email,
        createdAt,
        refCode,
        referredBy,
        refVisits,
      })),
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

/** Bilangan pendaftaran yang dibawa oleh setiap ahli (id ahli → bilangan). */
async function joinsByReferrer() {
  const db = getDb();
  if (!db) return new Map<number, number>();
  const rows = await db
    .select({ id: members.referredBy, n: count() })
    .from(members)
    .where(isNotNull(members.referredBy))
    .groupBy(members.referredBy);
  return new Map(rows.map((r) => [r.id as number, r.n]));
}

type Scored = { id: number; name: string; joins: number; visits: number };

async function scoreboard(): Promise<Scored[]> {
  const db = getDb();
  if (!db) return [];
  const joins = await joinsByReferrer();
  if (!joins.size) return [];
  const people = await db
    .select({ id: members.id, name: members.name, visits: members.refVisits })
    .from(members)
    .where(inArray(members.id, [...joins.keys()]));
  return people
    .map((p) => ({ ...p, joins: joins.get(p.id) ?? 0 }))
    .sort((a, b) => b.joins - a.joins || b.visits - a.visits || a.id - b.id);
}

/** Papan Juara Kongsi di laman utama: hanya yang sudah bawa sekurang-kurangnya seorang ahli baru. */
export async function loadLeaderboard(limit = 10): Promise<LeaderRow[]> {
  try {
    return (await scoreboard()).slice(0, limit).map((p) => ({ name: shortName(p.name), joins: p.joins, visits: p.visits }));
  } catch (error) {
    console.error('Gagal baca papan juara', error);
    return [];
  }
}

/** Markah seorang ahli melalui kod kongsinya. */
export async function loadMyStats(code: string): Promise<MyShareStats | null> {
  const db = getDb();
  if (!db) return null;
  const [me] = await db
    .select({ id: members.id, name: members.name, visits: members.refVisits })
    .from(members)
    .where(eq(members.refCode, code));
  if (!me) return null;
  const board = await scoreboard();
  const idx = board.findIndex((p) => p.id === me.id);
  return {
    name: shortName(me.name),
    visits: me.visits,
    joins: idx >= 0 ? board[idx].joins : 0,
    rank: idx >= 0 ? idx + 1 : null,
  };
}

/** Tambah satu pelawat pada pautan kongsi. */
export async function recordVisit(code: string) {
  const db = getDb();
  if (!db) return;
  await db
    .update(members)
    .set({ refVisits: sql`${members.refVisits} + 1` })
    .where(eq(members.refCode, code));
}
