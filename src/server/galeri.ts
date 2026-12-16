import { asc, desc } from 'drizzle-orm';
import { getDb } from '../../db';
import { photos } from '../../db/schema';
import { PHOTOS } from '../data';
import { Photo, photoUrl } from '../galeri';

export interface GaleriData {
  photos: Photo[];
  /** true bila gambar datang dari pangkalan data (boleh diurus di /admin). */
  fromDb: boolean;
}

/** Senarai gambar (tanpa data gambar), mengikut susunan. Jika pangkalan data tiada, guna PHOTOS dalam data.ts. */
export async function loadGaleri(): Promise<GaleriData> {
  const fallback: GaleriData = {
    photos: PHOTOS.map((p, i) => ({ id: -(i + 1), caption: p.caption, src: p.src, thumb: p.src })),
    fromDb: false,
  };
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
