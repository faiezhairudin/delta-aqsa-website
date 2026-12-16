/** Satu gambar galeri seperti yang dihantar ke pelayar (tanpa data gambar). */
export interface Photo {
  id: number;
  caption: string;
  /** URL gambar besar. */
  src: string;
  /** URL gambar kecil untuk grid. */
  thumb: string;
}

export const photoUrl = (id: number, size: 'besar' | 'kecil') => `/api/galeri/${id}${size === 'kecil' ? '?saiz=kecil' : ''}`;

/** Had gabungan data base64 supaya masih ada ruang untuk kapsyen dan metadata dalam baris D1. */
export const MAX_PHOTO_BASE64_LENGTH = 1_800_000;
