import { asc, desc } from 'drizzle-orm';
import { cached } from './publicCache';
import { getDb } from '../../db';
import { photos } from '../../db/schema';
import { Photo, photoUrl } from '../galeri';

export interface GaleriData {
  photos: Photo[];
  /** true bila gambar datang dari pangkalan data (boleh diurus di /admin). */
  fromDb: boolean;
}

/** Senarai gambar yang dimuat naik melalui galeri, mengikut susunan. */
export async function loadGaleri(): Promise<GaleriData> {
  const fallback: GaleriData = { photos: [], fromDb: false };
  const db = getDb();
  if (!db) return fallback;
  try {
    const rows = await db
      .select({ id: photos.id, caption: photos.caption })
      .from(photos)
      .orderBy(asc(photos.sortOrder), desc(photos.id));
    return {
      photos: rows.map((r) => ({ id: r.id, caption: r.caption, src: photoUrl(r.id, 'besar'), thumb: photoUrl(r.id, 'kecil') })),
      fromDb: true,
    };
  } catch (error) {
    console.error('Gagal baca galeri', error);
    return fallback;
  }
}

/** Untuk halaman awam: senarai galeri melalui cache (lihat publicCache.ts). */
export const loadGaleriCached = () => cached('galeri', loadGaleri, (d) => d.fromDb);
