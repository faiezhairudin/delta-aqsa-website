import { drizzle } from 'drizzle-orm/d1';
import { env } from 'cloudflare:workers';
import * as schema from './schema';

/** Pangkalan data, atau null jika D1 belum dihidupkan untuk laman ini. */
export function getDb() {
  if (!env.DB) return null;
  return drizzle(env.DB, { schema });
}
