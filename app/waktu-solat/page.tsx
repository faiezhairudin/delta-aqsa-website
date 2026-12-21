import type { Metadata } from "next";
import { WaktuSolatView } from "../../src/views";

export const metadata: Metadata = {
  title: "Waktu Solat Klang — DELTA AQ SAR",
  description: "Waktu solat hari ini zon Klang & Kuala Langat (JAKIM SGR03), kiraan hari ke Ramadan dan tarikh-tarikh penting Islam.",
  openGraph: {
    title: "Waktu Solat Klang — DELTA AQ SAR",
    description: "Waktu solat hari ini, berapa hari lagi Ramadan dan tarikh penting.",
  },
};

export default function WaktuSolatPage() {
  return <WaktuSolatView />;
}
