import App from "../src/App";
import { loadTimetable } from "../src/server/timetable";
import { loadPublicAnnouncements } from "../src/server/kariah";

// Jadual dibaca dari pangkalan data setiap kali laman dibuka, supaya perubahan di /admin terus kelihatan.
export const dynamic = "force-dynamic";

export default async function Home() {
  const [{ subjects, classes }, announcements] = await Promise.all([loadTimetable(), loadPublicAnnouncements()]);
  return <App subjects={subjects} classes={classes} announcements={announcements} />;
}
