import { HomeView } from "../src/views";
import { loadTimetable } from "../src/server/timetable";
import { loadPublicAnnouncements } from "../src/server/kariah";
import { loadGaleri } from "../src/server/galeri";

// Dibaca dari pangkalan data setiap kali laman dibuka, supaya perubahan di /admin terus kelihatan.
export const dynamic = "force-dynamic";

export default async function Home() {
  const [{ classes }, announcements, galeri] = await Promise.all([loadTimetable(), loadPublicAnnouncements(), loadGaleri()]);
  return <HomeView classes={classes} announcements={announcements} photos={galeri.photos} />;
}
