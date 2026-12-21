import type { Metadata } from "next";
import { JuaraView } from "../../src/views";
import { loadLeaderboard } from "../../src/server/kariah";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Juara Kongsi — DELTA AQ SAR",
  description: "Kongsi seruan infak, ajak kawan jadi ahli kariah, dan naik ke papan juara Surau Ar-Rawdhah.",
  openGraph: {
    title: "Juara Kongsi — DELTA AQ SAR",
    description: "Kongsi seruan infak, ajak kawan jadi ahli kariah, dan naik ke papan juara.",
  },
};

export default async function JuaraPage() {
  return <JuaraView leaderboard={await loadLeaderboard()} />;
}
