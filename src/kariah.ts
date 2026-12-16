// Jenis dan fungsi kongsi untuk ahli kariah & pengumuman (dipakai di pelayan dan pelayar).

export interface Member {
  id: number;
  name: string;
  address: string;
  /** Format 60xxxxxxxxx. */
  phone: string;
  email: string | null;
  createdAt: string;
}

export interface Announcement {
  id: number;
  title: string;
  body: string;
  published: boolean;
  createdAt: string;
}

/** Tukar nombor telefon Malaysia ke format 60xxxxxxxxx. Pulang null jika tidak sah. */
export function normalizePhone(raw: string): string | null {
  let d = raw.replace(/\D/g, '');
  if (d.startsWith('0')) d = `6${d}`;
  else if (d.startsWith('1')) d = `60${d}`;
  return /^60\d{8,10}$/.test(d) ? d : null;
}

/** 60123456789 → 012-345 6789 */
export function formatPhone(phone: string): string {
  const local = phone.startsWith('60') ? `0${phone.slice(2)}` : phone;
  const head = local.slice(0, 3);
  const rest = local.slice(3);
  return `${head}-${rest.slice(0, rest.length - 4)} ${rest.slice(-4)}`;
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('ms-MY', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kuala_Lumpur' });
