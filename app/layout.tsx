import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DELTA AQSA — Pusat Pengajian Al-Quran",
  description:
    "Pembelajaran Al-Quran moden, selesa dan dipercayai untuk semua peringkat umur.",
  openGraph: {
    type: "website",
    locale: "ms_MY",
    title: "DELTA AQSA — Pusat Pengajian Al-Quran",
    description:
      "Pembelajaran Al-Quran moden, selesa dan dipercayai untuk semua peringkat umur.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ms">
      <body>{children}</body>
    </html>
  );
}
