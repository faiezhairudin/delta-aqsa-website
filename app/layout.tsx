import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DELTA AQ SAR — Pusat Pengajian Al-Quran",
  description:
    "Pembelajaran Al-Quran moden, selesa dan dipercayai untuk semua peringkat umur.",
  icons: {
    icon: "/delta-aq-sar-logo.jpeg",
    shortcut: "/delta-aq-sar-logo.jpeg",
  },
  openGraph: {
    type: "website",
    locale: "ms_MY",
    title: "DELTA AQ SAR — Pusat Pengajian Al-Quran",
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
