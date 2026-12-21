import type { Metadata } from "next";
import { KiblatView } from "../../src/views";

export const metadata: Metadata = {
  title: "Arah Kiblat — DELTA AQ SAR",
  description: "Kompas kiblat di telefon: arah kiblat dari Surau Ar-Rawdhah, Shah Alam, atau dari lokasi anda.",
  openGraph: {
    title: "Arah Kiblat — DELTA AQ SAR",
    description: "Buka di telefon untuk cari arah kiblat dengan kompas.",
  },
};

export default function KiblatPage() {
  return <KiblatView />;
}
