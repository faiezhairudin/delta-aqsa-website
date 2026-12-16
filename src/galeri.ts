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
