import type { Metadata } from "next";
import { JadualView } from "../../src/views";
import { loadTimetableCached } from "../../src/server/timetable";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Jadual Kelas — DELTA AQ SAR",
  description: "Jadual mingguan kelas Talaqqi, Tahsin, Hafazan dan Bahasa Arab di Surau Ar-Rawdhah, Shah Alam. Tekan kelas untuk lihat guru dan daftar.",
  openGraph: {
    title: "Jadual Kelas — DELTA AQ SAR",
    description: "Jadual mingguan kelas Al-Quran di Surau Ar-Rawdhah, Shah Alam.",
  },
};

export default async function JadualPage() {
  const { subjects, classes } = await loadTimetableCached();
  return <JadualView subjects={subjects} classes={classes} />;
}
