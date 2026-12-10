import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DELTA AQ SAR — Pusat Pengajian Al-Quran",
  description:
    "Infak bulanan untuk kelas Al-Quran DELTA AQ SAR di Surau Ar-Rawdhah, Shah Alam. Jadual kelas Talaqqi, Tahsin, Hafazan dan Bahasa Arab, dengan pendaftaran melalui WhatsApp.",
  icons: {
    icon: "/delta-aq-sar-logo.jpeg",
    shortcut: "/delta-aq-sar-logo.jpeg",
  },
  openGraph: {
    type: "website",
    locale: "ms_MY",
    title: "DELTA AQ SAR — Pusat Pengajian Al-Quran",
    description:
      "Infak bulanan untuk kelas Al-Quran DELTA AQ SAR di Surau Ar-Rawdhah, Shah Alam. Jadual kelas Talaqqi, Tahsin, Hafazan dan Bahasa Arab, dengan pendaftaran melalui WhatsApp.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ms">
      <body>{children}</body>
    </html>
  );
}
