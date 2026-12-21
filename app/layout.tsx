import type { Metadata } from "next";
// Fon disimpan sendiri (bukan Google Fonts) supaya teks tidak menunggu pelayan luar.
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/outfit/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "DELTA AQ SAR — Pusat Pengajian Al-Quran",
  description:
    "Infak bulanan untuk kelas Al-Quran DELTA AQ SAR di Surau Ar-Rawdhah, Shah Alam. Jadual kelas Talaqqi, Tahsin, Hafazan dan Bahasa Arab, dengan pendaftaran melalui WhatsApp.",
  icons: {
    icon: "/favicon-96.png",
    shortcut: "/favicon-96.png",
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
