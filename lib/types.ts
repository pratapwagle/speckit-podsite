export interface Host {
  id: string;
  name: string;
  bio: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface Show {
  name: string;
  tagline: string;
  description: string;
  hosts: Host[];
}

export interface Episode {
  id: string;
  slug: string;
  number: number;
  title: string;
  description: string;
  summary: string;
  publishedAt: string;
  duration: string;
  coverSrc?: string;
  coverAlt?: string;
  audioSrc?: string;
  featured: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
