import type { Metadata } from "next";
import { KelasDibukaView } from "../../src/views";
import { loadKelasDibukaCached } from "../../src/server/kelasDibuka";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kelas Masih Dibuka — DELTA AQ SAR",
  description: "Kelas Al-Quran yang masih ada tempat kosong di Surau Ar-Rawdhah, Shah Alam. Pilih slot dan daftar terus melalui WhatsApp.",
  openGraph: {
    title: "Kelas Masih Dibuka — DELTA AQ SAR",
    description: "Kelas Al-Quran yang masih ada tempat kosong. Pilih slot dan daftar melalui WhatsApp.",
  },
};

export default async function KelasDibukaPage() {
  const { items } = await loadKelasDibukaCached();
  return <KelasDibukaView items={items} />;
}
