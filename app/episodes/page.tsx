import type { Metadata } from "next";
import { EpisodeList } from "@/components/EpisodeList";
import { getAllEpisodes } from "@/lib/episodes";

export const metadata: Metadata = {
  title: "Episodes",
  description: "Browse all twenty mock episodes from Signal & Noise.",
};

export default function EpisodesPage() {
  const episodes = getAllEpisodes();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="mb-10 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Catalog
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Episodes
        </h1>
        <p className="mt-3 text-base text-white/60">
          All {episodes.length} mock episodes, newest first. Open any episode for
          show notes and playback when audio is available.
        </p>
      </header>
      <EpisodeList episodes={episodes} />
    </div>
  );
}
