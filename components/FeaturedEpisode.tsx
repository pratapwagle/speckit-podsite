import Link from "next/link";
import type { Episode } from "@/lib/types";

interface FeaturedEpisodeProps {
  episode: Episode;
}

export function FeaturedEpisode({ episode }: FeaturedEpisodeProps) {
  return (
    <article className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-panel via-panel to-ink-deep p-6 shadow-glow sm:p-8 md:p-10">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 left-10 h-48 w-48 rounded-full bg-violet/25 blur-3xl"
      />

      <p className="relative text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        Featured episode
      </p>
      <p className="relative mt-3 text-sm text-white/55">
        Episode {episode.number} · {episode.duration} · {episode.publishedAt}
      </p>
      <h2 className="relative mt-3 max-w-2xl font-display text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl">
        {episode.title}
      </h2>
      <p className="relative mt-4 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
        {episode.summary}
      </p>
      <div className="relative mt-8 flex flex-wrap gap-3">
        <Link
          href={`/episodes/${episode.slug}/`}
          className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Listen to episode
        </Link>
        <Link
          href="/episodes/"
          className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white/90 transition hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Browse all episodes
        </Link>
      </div>
    </article>
  );
}
