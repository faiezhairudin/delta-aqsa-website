import type { Metadata } from "next";
import { SurauView } from "../../src/views";
import { loadSiaran } from "../../src/server/siaran";
import { loadTimetableCached } from "../../src/server/timetable";
import { loadPublicAnnouncementsCached } from "../../src/server/kariah";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Siaran Kuliah Surau Ar-Rawdhah — Live & Rakaman",
  description:
    "Tonton kuliah Surau Ar-Rawdhah, Seksyen 30 Shah Alam: siaran live dari Facebook surau, rakaman kuliah hari ini, aktiviti terdekat dan pengumuman.",
  openGraph: {
    title: "Siaran Kuliah Surau Ar-Rawdhah",
    description: "Pautan tetap untuk tonton kuliah live dan rakaman terkini Surau Ar-Rawdhah. Simpan dan kongsi.",
    images: ["/surau-ar-rawdhah-logo.webp"],
  },
};

export default async function SurauPage() {
  const [siaran, { subjects, classes }, announcements] = await Promise.all([
    loadSiaran(1),
    loadTimetableCached(),
    loadPublicAnnouncementsCached(2),
  ]);
  return (
    <SurauView
      broadcast={siaran.items[0] ?? null}
      serverNow={new Date().toISOString()}
      subjects={subjects}
      classes={classes}
      announcements={announcements}
    />
  );
}
