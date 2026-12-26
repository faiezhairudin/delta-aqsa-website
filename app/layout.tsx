import type { Metadata, Viewport } from "next";
// Fon disimpan sendiri (bukan Google Fonts) supaya teks tidak menunggu pelayan luar.
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/outfit/wght.css";
// Fon ayat Al-Quran: tanda baris Uthmani tidak dipaparkan betul oleh sesetengah fon telefon. Dimuat bila ada teks Arab sahaja.
import "@fontsource/amiri-quran/arabic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "DELTA AQ SAR — Pusat Pengajian Al-Quran",
  description:
    "Infak bulanan untuk kelas Al-Quran DELTA AQ SAR di Surau Ar-Rawdhah, Shah Alam. Jadual kelas Talaqqi, Tahsin, Hafazan dan Bahasa Arab, dengan pendaftaran melalui WhatsApp.",
  icons: {
    icon: "/favicon-96.png",
    shortcut: "/favicon-96.png",
    apple: "/apple-touch-icon.png",
  },
  // Boleh "Tambah ke Skrin Utama" (PWA): perlu untuk peringatan waktu solat di iPhone.
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "DELTA AQ SAR", statusBarStyle: "black-translucent" },
  openGraph: {
    type: "website",
    locale: "ms_MY",
    title: "DELTA AQ SAR — Pusat Pengajian Al-Quran",
    description:
      "Infak bulanan untuk kelas Al-Quran DELTA AQ SAR di Surau Ar-Rawdhah, Shah Alam. Jadual kelas Talaqqi, Tahsin, Hafazan dan Bahasa Arab, dengan pendaftaran melalui WhatsApp.",
  },
};

export const viewport: Viewport = { themeColor: "#062e20" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ms">
      <body>{children}</body>
    </html>
  );
}
