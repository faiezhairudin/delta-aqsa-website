import { HomeView } from "../src/views";
import { loadTimetableCached } from "../src/server/timetable";
import { loadPublicAnnouncementsCached } from "../src/server/kariah";
import { loadGaleriCached } from "../src/server/galeri";

// Dibaca melalui cache Cloudflare (dikosongkan setiap kali admin simpan), supaya laju tetapi perubahan di /admin terus kelihatan.
export const dynamic = "force-dynamic";

export default async function Home() {
  const [{ classes }, announcements, galeri] = await Promise.all([loadTimetableCached(), loadPublicAnnouncementsCached(), loadGaleriCached()]);
  return <HomeView classes={classes} announcements={announcements} photos={galeri.photos} />;
}
