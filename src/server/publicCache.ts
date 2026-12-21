/**
 * Cache Cloudflare untuk data halaman awam (jadual, pengumuman, galeri, kelas dibuka).
 *
 * Setiap bacaan D1 menambah ~0.4s sebelum halaman keluar. Data ini jarang berubah, jadi disimpan
 * dalam cache Cloudflare di lokasi pelawat selama CACHE_SECONDS. Bila admin simpan apa-apa di /admin,
 * worker/index.ts panggil clearPublicCache() supaya perubahan terus kelihatan.
 * Nota: cache Cloudflare adalah setiap lokasi (cth. Kuala Lumpur); lokasi lain mungkin lambat
 * sehingga CACHE_SECONDS sebelum nampak perubahan.
 */
const CACHE_SECONDS = 300;
const KEYS = ['jadual', 'pengumuman-2', 'pengumuman-3', 'galeri', 'kelas-dibuka'] as const;
export type PublicCacheKey = (typeof KEYS)[number];

const edgeCache = (): Cache | null => {
  try {
    return (globalThis.caches as unknown as { default?: Cache } | undefined)?.default ?? null;
  } catch {
    return null;
  }
};
const request = (key: string) => new Request(`https://cache.internal/awam/${key}`);

/** Baca dari cache; jika tiada, panggil load() dan simpan hasilnya (hanya jika ok(hasil) benar). */
export async function cached<T>(key: PublicCacheKey, load: () => Promise<T>, ok: (value: T) => boolean): Promise<T> {
  const cache = edgeCache();
  if (cache) {
    try {
      const hit = await cache.match(request(key));
      if (hit) return (await hit.json()) as T;
    } catch {
      // Cache rosak atau tidak tersedia: baca terus dari pangkalan data.
    }
  }
  const value = await load();
  if (cache && ok(value)) {
    try {
      await cache.put(
        request(key),
        new Response(JSON.stringify(value), {
          headers: { 'content-type': 'application/json', 'cache-control': `public, max-age=${CACHE_SECONDS}` },
        }),
      );
    } catch {
      // Abaikan: halaman tetap keluar.
    }
  }
  return value;
}

/** Kosongkan semua data awam dalam cache (dipanggil selepas admin simpan perubahan). */
export async function clearPublicCache() {
  const cache = edgeCache();
  if (!cache) return;
  await Promise.all(KEYS.map((key) => cache.delete(request(key)).catch(() => false)));
}
