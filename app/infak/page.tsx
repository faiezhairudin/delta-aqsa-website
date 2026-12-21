import type { Metadata } from "next";
import { InfakView } from "../../src/views";
import { loadPublicAnnouncementsCached } from "../../src/server/kariah";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Infak Bulanan — DELTA AQ SAR",
  description: "Infak bulanan untuk gaji guru Al-Quran dan bil Surau Ar-Rawdhah, Shah Alam. Imbas DuitNow QR, walaupun RM10 sebulan.",
  openGraph: {
    title: "Infak Bulanan — DELTA AQ SAR",
    description: "Infak bulanan untuk gaji guru Al-Quran dan bil Surau Ar-Rawdhah. Imbas DuitNow QR, walaupun RM10 sebulan.",
  },
};

export default async function InfakPage() {
  return <InfakView announcements={await loadPublicAnnouncementsCached()} />;
}
