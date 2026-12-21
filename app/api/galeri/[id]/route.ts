import { eq } from 'drizzle-orm';
import { getDb } from '../../../../db';
import { photos } from '../../../../db/schema';

export const dynamic = 'force-dynamic';

/** Hantar satu gambar galeri. ?saiz=kecil untuk versi grid. */
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  const db = getDb();
  if (!db || !Number.isInteger(id)) return new Response('Tiada', { status: 404 });

  const small = new URL(request.url).searchParams.get('saiz') === 'kecil';
  // Gambar tidak pernah ditukar (muat naik baru = nombor baru), jadi nombor + saiz cukup sebagai ETag.
  const etag = `"galeri-${id}-${small ? 'kecil' : 'besar'}"`;
  // Pelayar tetap semak setiap kali (gambar yang dipadam, cth. ibu bapa tarik balik izin, terus hilang),
  // tetapi gambar yang masih ada dibalas 304 tanpa dimuat turun semula.
  const cacheControl = 'private, no-cache';
  if (request.headers.get('if-none-match') === etag) {
    const [exists] = await db.select({ id: photos.id }).from(photos).where(eq(photos.id, id)).limit(1);
    if (!exists) return new Response('Tiada', { status: 404 });
    return new Response(null, { status: 304, headers: { etag, 'cache-control': cacheControl } });
  }
  const [row] = await db
    .select({ mime: photos.mime, data: small ? photos.thumb : photos.image })
    .from(photos)
    .where(eq(photos.id, id))
    .limit(1);
  if (!row) return new Response('Tiada', { status: 404 });

  const bytes = Uint8Array.from(atob(row.data), (c) => c.charCodeAt(0));
  return new Response(bytes, {
    headers: {
      'content-type': row.mime,
      etag,
      'cache-control': cacheControl,
    },
  });
}
