import { eq, sql } from 'drizzle-orm';
import { getDb } from '../../../../db';
import { photos } from '../../../../db/schema';
import { checkAdmin } from '../../../../src/server/auth';
import { loadGaleri } from '../../../../src/server/galeri';
import { MAX_PHOTO_BASE64_LENGTH } from '../../../../src/galeri';

export const dynamic = 'force-dynamic';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const fail = (message: string, status = 400) => json({ error: message }, status);

const MIMES = ['image/jpeg', 'image/webp', 'image/png'];
const isBase64 = (s: string) => s.length > 0 && s.length % 4 === 0 && /^[A-Za-z0-9+/]+={0,2}$/.test(s);
const readCaption = (v: unknown) => String(v ?? '').trim().slice(0, 200);

export async function GET(request: Request) {
  if (!checkAdmin(request.headers).allowed) return fail('Tiada akses.', 403);
  return json(await loadGaleri());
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

  switch (body.action) {
    case 'add': {
      if (body.parentConsentConfirmed !== true) return fail('Sahkan persetujuan ibu bapa atau penjaga sebelum memuat naik gambar.');
      const { mime, image, thumb } = body;
      if (!MIMES.includes(mime)) return fail('Jenis gambar tidak disokong.');
      if (typeof image !== 'string' || typeof thumb !== 'string') return fail('Gambar tidak sah.');
      if (image.length + thumb.length > MAX_PHOTO_BASE64_LENGTH) return fail('Gambar terlalu besar.');
      if (!isBase64(image) || !isBase64(thumb)) return fail('Gambar tidak sah.');
      // Gambar baru dipaparkan paling depan.
      const [{ min }] = await db.select({ min: sql<number>`coalesce(min(${photos.sortOrder}), 0)` }).from(photos);
      const now = new Date().toISOString();
      await db.insert(photos).values({
        caption: readCaption(body.caption),
        mime,
        image,
        thumb,
        sortOrder: Number(min) - 1,
        createdAt: now,
        parentConsentConfirmedAt: now,
      });
      break;
    }
    case 'caption':
      if (!Number.isInteger(id)) return fail('Gambar tidak sah.');
      await db.update(photos).set({ caption: readCaption(body.caption) }).where(eq(photos.id, id));
      break;
    case 'delete':
      if (!Number.isInteger(id)) return fail('Gambar tidak sah.');
      await db.delete(photos).where(eq(photos.id, id));
      break;
    case 'order': {
      const ids: unknown = body.ids;
      if (!Array.isArray(ids) || !ids.every((x) => Number.isInteger(x))) return fail('Susunan tidak sah.');
      if (ids.length === 0) break;
      await db.batch(
        ids.map((pid, i) => db.update(photos).set({ sortOrder: i }).where(eq(photos.id, pid as number))) as any,
      );
      break;
    }
    default:
      return fail('Tindakan tidak dikenali.');
  }

  return json(await loadGaleri());
}
