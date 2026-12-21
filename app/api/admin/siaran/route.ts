import { eq } from 'drizzle-orm';
import { getDb } from '../../../../db';
import { broadcasts } from '../../../../db/schema';
import { checkAdmin } from '../../../../src/server/auth';
import { expandFbLink, loadSiaran, syncFromFacebook } from '../../../../src/server/siaran';
import { cleanFbUrl, isFbShortLink } from '../../../../src/siaran';

export const dynamic = 'force-dynamic';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const fail = (message: string, status = 400) => json({ error: message }, status);

export async function GET(request: Request) {
  if (!checkAdmin(request.headers).allowed) return fail('Tiada akses.', 403);
  return json(await loadSiaran());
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
  if (['end', 'relive', 'vertical', 'delete'].includes(body.action) && !Number.isInteger(id)) return fail('Siaran tidak sah.');
  const now = new Date().toISOString();
  let shortLinkWarning = false;

  switch (body.action) {
    case 'add': {
      const cleaned = cleanFbUrl(String(body.url ?? '').slice(0, 1000));
      if (!cleaned) return fail('Tampal pautan video dari Facebook (facebook.com atau fb.watch).');
      const live = body.live ? 1 : 0;
      const fullUrl = await expandFbLink(cleaned);
      if (isFbShortLink(fullUrl)) shortLinkWarning = true;
      // Hanya satu siaran boleh "Sedang Live" pada satu masa.
      if (live) await db.update(broadcasts).set({ live: 0, endedAt: now }).where(eq(broadcasts.live, 1));
      await db.insert(broadcasts).values({
        url: fullUrl,
        title: String(body.title ?? '').trim().slice(0, 160),
        live,
        vertical: body.vertical ? 1 : 0,
        startedAt: now,
        endedAt: live ? null : now,
        createdAt: now,
      });
      break;
    }
    case 'end':
      await db.update(broadcasts).set({ live: 0, endedAt: now }).where(eq(broadcasts.id, id));
      break;
    case 'relive':
      await db.update(broadcasts).set({ live: 0, endedAt: now }).where(eq(broadcasts.live, 1));
      await db.update(broadcasts).set({ live: 1, endedAt: null, startedAt: now }).where(eq(broadcasts.id, id));
      break;
    case 'vertical':
      await db
        .update(broadcasts)
        .set({ vertical: body.vertical ? 1 : 0 })
        .where(eq(broadcasts.id, id));
      break;
    case 'delete': {
      const [row] = await db.select().from(broadcasts).where(eq(broadcasts.id, id)).limit(1);
      if (row?.fbId) {
        // Siaran yang diambil automatik: sembunyikan sahaja, supaya tidak diambil semula dari Facebook.
        await db.update(broadcasts).set({ hidden: 1, live: 0, endedAt: row.endedAt ?? now }).where(eq(broadcasts.id, id));
      } else {
        await db.delete(broadcasts).where(eq(broadcasts.id, id));
      }
      break;
    }
    case 'sync':
      await syncFromFacebook(true);
      break;
    default:
      return fail('Tindakan tidak dikenali.');
  }

  const data = await loadSiaran();
  return json(
    shortLinkWarning
      ? {
          ...data,
          warning:
            'Disimpan, tetapi ini pautan kongsi pendek dan Facebook mungkin tunjuk "Video unavailable". Buka pautan itu dalam Safari/Chrome, salin alamat di bar atas (ada /videos/ atau watch?v=), dan tampal semula.',
        }
      : data,
  );
}
