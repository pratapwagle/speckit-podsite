import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AudioPlayer } from "@/components/AudioPlayer";
import {
  getAllEpisodes,
  getEpisodeBySlug,
  getStaticEpisodeSlugs,
} from "@/lib/episodes";

interface EpisodePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getStaticEpisodeSlugs();
}

export async function generateMetadata({
  params,
}: EpisodePageProps): Promise<Metadata> {
  const { slug } = await params;
  const episode = getEpisodeBySlug(slug);
  if (!episode) {
    return { title: "Episode not found" };
  }
  return {
    title: episode.title,
    description: episode.summary,
  };
}

export default async function EpisodePage({ params }: EpisodePageProps) {
  const { slug } = await params;
  const episode = getEpisodeBySlug(slug);

  if (!episode) {
    notFound();
  }

  const all = getAllEpisodes();
  const index = all.findIndex((item) => item.id === episode.id);
  const newer = index > 0 ? all[index - 1] : undefined;
  const older = index >= 0 && index < all.length - 1 ? all[index + 1] : undefined;

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        href="/episodes/"
        className="text-sm font-medium text-accent hover:text-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        ← All episodes
      </Link>

      <header className="mt-6">
        {episode.coverSrc ? (
          <Image
            src={episode.coverSrc}
            alt={episode.coverAlt ?? `Cover for ${episode.title}`}
            width={720}
            height={400}
            className="mb-8 h-auto w-full max-w-md rounded-2xl border border-white/10 object-cover"
            priority
          />
        ) : null}
        <p className="text-sm text-white/50">
          Episode {episode.number} · {episode.duration} · {episode.publishedAt}
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white break-words sm:text-4xl">
          {episode.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-white/65">
          {episode.summary}
        </p>
      </header>

      {episode.audioSrc ? (
        <div className="mt-8">
          <AudioPlayer src={episode.audioSrc} title={episode.title} />
        </div>
      ) : (
        <p className="mt-8 rounded-2xl border border-dashed border-white/15 bg-panel/40 px-4 py-3 text-sm text-white/55">
          Mock audio is not attached to this episode. Metadata and show notes are
          still available below.
        </p>
      )}

      <section className="mt-10" aria-labelledby="notes-heading">
        <h2
          id="notes-heading"
          className="font-display text-xl font-semibold text-white"
        >
          Show notes
        </h2>
        <p className="mt-4 text-base leading-relaxed text-white/70 break-words">
          {episode.description}
        </p>
      </section>

      <nav
        aria-label="Adjacent episodes"
        className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 sm:flex-row sm:justify-between"
      >
        {older ? (
          <Link
            href={`/episodes/${older.slug}/`}
            className="text-sm text-white/70 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            ← Ep. {older.number}: {older.title}
          </Link>
        ) : (
          <span />
        )}
        {newer ? (
          <Link
            href={`/episodes/${newer.slug}/`}
            className="text-sm text-white/70 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-right"
          >
            Ep. {newer.number}: {newer.title} →
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
