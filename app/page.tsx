import App from "../src/App";
import { loadTimetable } from "../src/server/timetable";
import { loadLeaderboard, loadPublicAnnouncements } from "../src/server/kariah";
import { loadGaleri } from "../src/server/galeri";

// Jadual dibaca dari pangkalan data setiap kali laman dibuka, supaya perubahan di /admin terus kelihatan.
export const dynamic = "force-dynamic";

export default async function Home() {
  const [{ subjects, classes }, announcements, leaderboard, galeri] = await Promise.all([
    loadTimetable(),
    loadPublicAnnouncements(),
    loadLeaderboard(),
    loadGaleri(),
  ]);
  return <App subjects={subjects} classes={classes} announcements={announcements} leaderboard={leaderboard} photos={galeri.photos} />;
}
