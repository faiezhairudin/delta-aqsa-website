import { eq } from 'drizzle-orm';
import { getDb } from '../../../db';
import { classes, subjects } from '../../../db/schema';
import { DAYS, SUBJECT_COLORS } from '../../../src/data';
import { checkAdmin } from '../../../src/server/auth';
import { loadTimetable } from '../../../src/server/timetable';

export const dynamic = 'force-dynamic';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

const fail = (message: string, status = 400) => json({ error: message }, status);

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

function isForeignKeyError(error: unknown): boolean {
  while (error instanceof Error) {
    if (error.message.includes('FOREIGN KEY constraint failed')) return true;
    error = error.cause;
  }
  return false;
}

type ClassInput = { subject?: unknown; teacher?: unknown; day?: unknown; start?: unknown; end?: unknown };

function readClass(input: ClassInput) {
  const subject = String(input.subject ?? '').trim();
  const teacher = String(input.teacher ?? '').trim().slice(0, 80);
  const day = String(input.day ?? '');
  const start = String(input.start ?? '');
  const end = String(input.end ?? '');
  if (!subject) return { error: 'Pilih jenis kelas.' };
  if (!teacher) return { error: 'Isi nama guru.' };
  if (!(DAYS as readonly string[]).includes(day)) return { error: 'Hari tidak sah.' };
  if (!TIME.test(start) || !TIME.test(end)) return { error: 'Masa tidak sah.' };
  if (end <= start) return { error: 'Masa tamat mesti selepas masa mula.' };
  return { value: { subjectId: subject, teacher, day, start, end } };
}

function readSubject(input: { name?: unknown; color?: unknown }) {
  const name = String(input.name ?? '').trim().slice(0, 80);
  const color = String(input.color ?? '');
  if (!name) return { error: 'Isi nama kelas.' };
  if (!(color in SUBJECT_COLORS)) return { error: 'Warna tidak sah.' };
  return { value: { name, color } };
}

const slug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40) || 'kelas';

export async function GET(request: Request) {
  if (!checkAdmin(request.headers).allowed) return fail('Tiada akses.', 403);
  return json(await loadTimetable());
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

  const subjectExists = async (id: string) =>
    (await db.select({ id: subjects.id }).from(subjects).where(eq(subjects.id, id))).length > 0;

  switch (body.action) {
    case 'addClass':
    case 'updateClass': {
      const parsed = readClass(body.class ?? {});
      if ('error' in parsed) return fail(parsed.error);
      if (!(await subjectExists(parsed.value.subjectId))) return fail('Jenis kelas tidak wujud.');
      try {
        if (body.action === 'addClass') {
          await db.insert(classes).values(parsed.value);
        } else {
          const id = Number(body.id);
          if (!Number.isInteger(id)) return fail('Kelas tidak sah.');
          await db.update(classes).set(parsed.value).where(eq(classes.id, id));
        }
      } catch (error) {
        if (isForeignKeyError(error)) return fail('Jenis kelas ini sudah dipadam. Pilih jenis lain.', 409);
        throw error;
      }
      break;
    }
    case 'deleteClass': {
      const id = Number(body.id);
      if (!Number.isInteger(id)) return fail('Kelas tidak sah.');
      await db.delete(classes).where(eq(classes.id, id));
      break;
    }
    case 'addSubject': {
      const parsed = readSubject(body.subject ?? {});
      if ('error' in parsed) return fail(parsed.error);
      let id = slug(parsed.value.name);
      for (let n = 2; await subjectExists(id); n++) id = `${slug(parsed.value.name)}-${n}`;
      const count = (await db.select({ id: subjects.id }).from(subjects)).length;
      await db.insert(subjects).values({ id, ...parsed.value, sortOrder: count });
      break;
    }
    case 'updateSubject': {
      const parsed = readSubject(body.subject ?? {});
      if ('error' in parsed) return fail(parsed.error);
      await db.update(subjects).set(parsed.value).where(eq(subjects.id, String(body.id)));
      break;
    }
    case 'deleteSubject': {
      const id = String(body.id);
      const used = await db.select({ id: classes.id }).from(classes).where(eq(classes.subjectId, id));
      if (used.length) return fail(`Masih ada ${used.length} kelas guna jenis ini. Padam atau tukar kelas itu dahulu.`);
      try {
        await db.delete(subjects).where(eq(subjects.id, id));
      } catch (error) {
        if (isForeignKeyError(error)) return fail('Jenis ini masih digunakan. Padam atau tukar kelas itu dahulu.', 409);
        throw error;
      }
      break;
    }
    default:
      return fail('Tindakan tidak dikenali.');
  }

  return json(await loadTimetable());
}
