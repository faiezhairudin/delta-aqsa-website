/// <reference types="@cloudflare/workers-types" />

// Pembolehubah dari Sites, dibaca dengan `import { env } from 'cloudflare:workers'`.
declare namespace Cloudflare {
  interface Env {
    /** Pangkalan data D1 untuk jadual kelas (dari .openai/hosting.json). */
    DB?: D1Database;
    /** Rahsia: e-mel ChatGPT yang dibenarkan masuk /admin, dipisah dengan koma. */
    ADMIN_EMAILS?: string;
  }
}
interface Env extends Cloudflare.Env {}
