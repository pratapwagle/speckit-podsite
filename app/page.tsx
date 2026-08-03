import Link from "next/link";
import { FeaturedEpisode } from "@/components/FeaturedEpisode";
import { EpisodeCard } from "@/components/EpisodeCard";
import { show } from "@/data/show";
import { getAllEpisodes, getFeaturedEpisode } from "@/lib/episodes";

export default function HomePage() {
  const featured = getFeaturedEpisode();
  const recent = getAllEpisodes()
    .filter((episode) => episode.id !== featured.id)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <section className="mb-12 max-w-3xl" aria-labelledby="hero-heading">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          A modern podcast experience
        </p>
        <h1
          id="hero-heading"
          className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl"
        >
          {show.name}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-white/70 sm:text-xl">
          {show.tagline}
        </p>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/55">
          {show.description}
        </p>
      </section>

      <section aria-labelledby="featured-heading" className="mb-16">
        <h2 id="featured-heading" className="sr-only">
          Featured episode
        </h2>
        <FeaturedEpisode episode={featured} />
      </section>

      <section aria-labelledby="latest-heading">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2
              id="latest-heading"
              className="font-display text-2xl font-semibold tracking-tight text-white"
            >
              Latest from the catalog
            </h2>
            <p className="mt-1 text-sm text-white/50">
              A quick sample—explore all twenty episodes in the full archive.
            </p>
          </div>
          <Link
            href="/episodes/"
            className="shrink-0 text-sm font-semibold text-accent hover:text-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            View all
          </Link>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recent.map((episode) => (
            <li key={episode.id}>
              <EpisodeCard episode={episode} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
