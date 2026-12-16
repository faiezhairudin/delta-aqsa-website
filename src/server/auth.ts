import { env } from 'cloudflare:workers';

export interface AdminCheck {
  email: string | null;
  name: string | null;
  allowed: boolean;
}

/** E-mel yang dibenarkan, dari rahsia ADMIN_EMAILS (dipisah dengan koma). */
const allowedEmails = () =>
  (env.ADMIN_EMAILS ?? '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

/** Semak pengguna yang log masuk dengan ChatGPT (pengepala dari Sites). */
export function checkAdmin(headers: Headers): AdminCheck {
  const email = headers.get('oai-authenticated-user-email')?.trim().toLowerCase() || null;
  const name = headers.get('oai-authenticated-user-full-name') || null;
  return { email, name, allowed: Boolean(email && allowedEmails().includes(email)) };
}
