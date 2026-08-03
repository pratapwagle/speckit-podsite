import Link from "next/link";
import type { Episode } from "@/lib/types";

interface EpisodeCardProps {
  episode: Episode;
}

export function EpisodeCard({ episode }: EpisodeCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-panel/60 p-5 transition hover:border-accent/40 hover:bg-panel">
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-full bg-white/5 px-2.5 py-1 text-xs font-medium text-accent">
          Ep. {episode.number}
        </span>
        <span className="text-xs text-white/45">{episode.duration}</span>
      </div>
      <h3 className="mt-3 font-display text-lg font-semibold leading-snug tracking-tight text-white break-words">
        <Link
          href={`/episodes/${episode.slug}/`}
          className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className="bg-gradient-to-r from-accent to-accent bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] group-hover:bg-[length:100%_2px]">
            {episode.title}
          </span>
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-white/60 line-clamp-3">
        {episode.summary}
      </p>
      <p className="mt-4 text-xs text-white/40">{episode.publishedAt}</p>
    </article>
  );
}
