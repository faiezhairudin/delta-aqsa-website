/** Satu kelas yang masih dibuka untuk pelajar baru. */
export interface OpenClass {
  id: number;
  title: string;
  /** Maklumat pengajian, satu baris satu perkara. */
  details: string;
  /** Slot kosong, satu baris satu slot. */
  slots: string;
  note: string;
  published: boolean;
}

/** Pecahkan teks kepada baris yang tidak kosong. */
export const lines = (text: string) =>
  text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

/** Mesej WhatsApp siap ditulis untuk daftar satu slot. */
export const daftarText = (title: string, slot?: string) =>
  `Assalamualaikum admin DELTA AQ SAR. Saya berminat untuk daftar kelas ${title}${slot ? `, slot: ${slot}` : ''}.\nNama:\nUmur pelajar:`;
