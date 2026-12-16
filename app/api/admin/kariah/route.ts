import { eq } from 'drizzle-orm';
import { getDb } from '../../../../db';
import { announcements, members } from '../../../../db/schema';
import { checkAdmin } from '../../../../src/server/auth';
import { loadKariah } from '../../../../src/server/kariah';

export const dynamic = 'force-dynamic';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const fail = (message: string, status = 400) => json({ error: message }, status);

function readAnnouncement(input: { title?: unknown; body?: unknown; published?: unknown }) {
  const title = String(input.title ?? '').trim().slice(0, 120);
  const body = String(input.body ?? '').trim().slice(0, 3000);
  if (!title) return { error: 'Isi tajuk pengumuman.' };
  if (!body) return { error: 'Isi mesej pengumuman.' };
  return { value: { title, body, published: input.published === false ? 0 : 1 } };
}

export async function GET(request: Request) {
  if (!checkAdmin(request.headers).allowed) return fail('Tiada akses.', 403);
  return json(await loadKariah());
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
  const id = Number(body.id);

  switch (body.action) {
    case 'deleteMember':
      if (!Number.isInteger(id)) return fail('Ahli tidak sah.');
      await db.delete(members).where(eq(members.id, id));
      break;
    case 'addAnnouncement':
    case 'updateAnnouncement': {
      const parsed = readAnnouncement(body.announcement ?? {});
      if ('error' in parsed) return fail(parsed.error);
      if (body.action === 'addAnnouncement') {
        await db.insert(announcements).values({ ...parsed.value, createdAt: new Date().toISOString() });
      } else {
        if (!Number.isInteger(id)) return fail('Pengumuman tidak sah.');
        await db.update(announcements).set(parsed.value).where(eq(announcements.id, id));
      }
      break;
    }
    case 'deleteAnnouncement':
      if (!Number.isInteger(id)) return fail('Pengumuman tidak sah.');
      await db.delete(announcements).where(eq(announcements.id, id));
      break;
    default:
      return fail('Tindakan tidak dikenali.');
  }

  return json(await loadKariah());
}
