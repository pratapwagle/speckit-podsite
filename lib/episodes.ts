import { episodes } from "@/data/episodes";
import type { Episode } from "@/lib/types";

function byNewest(a: Episode, b: Episode): number {
  return (
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getAllEpisodes(): Episode[] {
  return [...episodes].sort(byNewest);
}

export function getFeaturedEpisode(): Episode {
  const featured = episodes.find((episode) => episode.featured);
  if (featured) {
    return featured;
  }
  return getAllEpisodes()[0];
}

export function getEpisodeBySlug(slug: string): Episode | undefined {
  return episodes.find((episode) => episode.slug === slug);
}

export function getStaticEpisodeSlugs(): { slug: string }[] {
  return episodes.map((episode) => ({ slug: episode.slug }));
}
