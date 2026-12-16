import App from "../src/App";
import { loadTimetable } from "../src/server/timetable";

// Jadual dibaca dari pangkalan data setiap kali laman dibuka, supaya perubahan di /admin terus kelihatan.
export const dynamic = "force-dynamic";

export default async function Home() {
  const { subjects, classes } = await loadTimetable();
  return <App subjects={subjects} classes={classes} />;
}
