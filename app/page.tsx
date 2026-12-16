import App from "../src/App";
import { loadTimetable } from "../src/server/timetable";
import { loadLeaderboard, loadPublicAnnouncements } from "../src/server/kariah";

// Jadual dibaca dari pangkalan data setiap kali laman dibuka, supaya perubahan di /admin terus kelihatan.
export const dynamic = "force-dynamic";

export default async function Home() {
  const [{ subjects, classes }, announcements, leaderboard] = await Promise.all([
    loadTimetable(),
    loadPublicAnnouncements(),
    loadLeaderboard(),
  ]);
  return <App subjects={subjects} classes={classes} announcements={announcements} leaderboard={leaderboard} />;
}
