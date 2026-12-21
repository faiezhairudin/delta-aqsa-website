import { eq, sql } from 'drizzle-orm';
import { getDb } from '../../../../db';
import { openClasses } from '../../../../db/schema';
import { checkAdmin } from '../../../../src/server/auth';
import { loadKelasDibuka } from '../../../../src/server/kelasDibuka';
import { lines } from '../../../../src/kelasDibuka';

export const dynamic = 'force-dynamic';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const fail = (message: string, status = 400) => json({ error: message }, status);

const clean = (v: unknown, max: number) => String(v ?? '').trim().slice(0, max);
const cleanLines = (v: unknown, max: number) => lines(String(v ?? '')).join('\n').slice(0, max);

/** Baca dan semak isi borang kelas. */
function readItem(v: any) {
  const item = {
    title: clean(v?.title, 120),
    details: cleanLines(v?.details, 1500),
    slots: cleanLines(v?.slots, 2000),
    note: clean(v?.note, 200),
  };
  if (!item.title) return { error: 'Isi nama kelas.' } as const;
  if (!item.slots) return { error: 'Isi sekurang-kurangnya satu slot yang masih kosong.' } as const;
  return { item } as const;
}

export async function GET(request: Request) {
  if (!checkAdmin(request.headers).allowed) return fail('Tiada akses.', 403);
  return json(await loadKelasDibuka());
}

export async function POST(request: Request) {
  if (!checkAdmin(request.headers).allowed) return fail('Tiada akses.', 403);
  const db = getDb();
  if (!db) return fail('Pangkalan data belum dihidupkan untuk laman ini.', 503);

  let body: Record<string, any>;
  try {
    body = await request.json();
  } catch {
    return fail('Permintaan tidak sah.');
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return fail('Permintaan tidak sah.');
  const id = Number(body.id);
  const needId = ['update', 'toggle', 'delete'].includes(body.action);
  if (needId && !Number.isInteger(id)) return fail('Kelas tidak sah.');

  switch (body.action) {
    case 'add': {
      const r = readItem(body.item);
      if ('error' in r) return fail(r.error!);
      // Kelas baru dipaparkan paling atas.
      const [{ min }] = await db.select({ min: sql<number>`coalesce(min(${openClasses.sortOrder}), 0)` }).from(openClasses);
      await db.insert(openClasses).values({ ...r.item, sortOrder: Number(min) - 1, createdAt: new Date().toISOString() });
      break;
    }
    case 'update': {
      const r = readItem(body.item);
      if ('error' in r) return fail(r.error!);
      await db.update(openClasses).set(r.item).where(eq(openClasses.id, id));
      break;
    }
    case 'toggle':
      await db
        .update(openClasses)
        .set({ published: body.published ? 1 : 0 })
        .where(eq(openClasses.id, id));
      break;
    case 'delete':
      await db.delete(openClasses).where(eq(openClasses.id, id));
      break;
    case 'order': {
      const ids: unknown = body.ids;
      if (!Array.isArray(ids) || !ids.every((x) => Number.isInteger(x))) return fail('Susunan tidak sah.');
      if (ids.length === 0) break;
      await db.batch(
        ids.map((cid, i) => db.update(openClasses).set({ sortOrder: i }).where(eq(openClasses.id, cid as number))) as any,
      );
      break;
    }
    default:
      return fail('Tindakan tidak dikenali.');
  }

  return json(await loadKelasDibuka());
}
