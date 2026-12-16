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
      // Setiap permintaan perlu menyemak sama ada gambar masih diterbitkan.
      'cache-control': 'no-store',
    },
  });
}
