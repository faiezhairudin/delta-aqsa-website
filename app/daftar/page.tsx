import type { Metadata } from "next";
import { DaftarView } from "../../src/views";

export const metadata: Metadata = {
  title: "Daftar Ahli Kariah — DELTA AQ SAR",
  description: "Daftar percuma sebagai ahli kariah Surau Ar-Rawdhah. Terima pengumuman kelas, kuliah dan program Ramadan terus ke WhatsApp.",
  openGraph: {
    title: "Daftar Ahli Kariah — DELTA AQ SAR",
    description: "Daftar percuma sebagai ahli kariah Surau Ar-Rawdhah dan terima pengumuman terus ke WhatsApp.",
  },
};

export default function DaftarPage() {
  return <DaftarView />;
}
