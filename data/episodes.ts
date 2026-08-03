import type { Episode } from "@/lib/types";

const topics = [
  {
    title: "Designing for Delight at Scale",
    summary: "How product teams keep craft alive when millions of people show up.",
    description:
      "We unpack the tension between polish and velocity with a design leader who rebuilt a design system used across dozens of products. Topics include critique culture, token architecture, and knowing when good enough is actually good.",
  },
  {
    title: "The Quiet Power of Side Projects",
    summary: "Why the best ideas often start after hours—and how to ship them.",
    description:
      "A founder and an open-source maintainer compare notes on nights-and-weekends work: scope control, finding collaborators, and turning experiments into something people rely on without burning out.",
  },
  {
    title: "Sound Design for Storytellers",
    summary: "Making audio that feels intentional, not decorative.",
    description:
      "A sound designer walks through how texture, silence, and motif shape listener emotion. We demo a few before/after clips and talk tooling for indie podcast teams.",
  },
  {
    title: "Building in Public Without the Hype",
    summary: "Transparency that helps users—not just the algorithm.",
    description:
      "What honest progress updates look like when you are early, wrong, or stuck. Our guest shares templates for changelogs, roadmaps, and community updates that build trust.",
  },
  {
    title: "The Ethics of Recommendation Engines",
    summary: "When personalization becomes a trap.",
    description:
      "A researcher maps the tradeoffs between relevance, serendipity, and manipulation. We discuss user controls that actually work and design patterns that restore agency.",
  },
  {
    title: "From Prototype to Ritual",
    summary: "How products become habits people defend.",
    description:
      "We explore onboarding, empty states, and the small loops that turn first use into weekly use—without dark patterns.",
  },
  {
    title: "Writing That Survives the Scroll",
    summary: "Craft lessons from editors who still believe in long form.",
    description:
      "An editor and a newsletter author break down structure, voice, and revision habits that keep writing clear when attention is scarce.",
  },
  {
    title: "Remote Teams That Actually Collaborate",
    summary: "Beyond standups and emoji reactions.",
    description:
      "Practical rituals for distributed product orgs: async decision logs, critique sessions, and when to insist on real-time conversation.",
  },
  {
    title: "The Comeback of Local Creative Scenes",
    summary: "Why place still matters in a networked world.",
    description:
      "Artists and organizers talk about venues, micro-communities, and how digital tools amplify—not replace—in-person culture.",
  },
  {
    title: "Measuring What Matters",
    summary: "Metrics that guide product without warping the mission.",
    description:
      "A data lead shares how their team chose north-star metrics, killed vanity dashboards, and kept qualitative research in the loop.",
  },
  {
    title: "Type, Color, and Emotion on the Web",
    summary: "Visual systems that feel like a brand, not a template.",
    description:
      "A brand designer demos how type scale, contrast, and motion set tone before a single headline is read—especially on mobile.",
  },
  {
    title: "Indie Hardware Is Having a Moment",
    summary: "Tinkerers shipping devices the big platforms ignore.",
    description:
      "From niche sensors to beautiful tools, we meet makers who manufacture small batches and sell direct—and what software teams can learn from them.",
  },
  {
    title: "Coaching Engineers Into Leaders",
    summary: "The soft skills that are actually hard skills.",
    description:
      "An engineering manager outlines frameworks for feedback, scope negotiation, and protecting maker time without abandoning the team.",
  },
  {
    title: "Climate Tech Without the Buzzwords",
    summary: "Operators shipping real carbon impact.",
    description:
      "We cut through greenwashing and look at measurement, supply chains, and products where climate outcomes are first-class requirements.",
  },
  {
    title: "The Future of Listening",
    summary: "Podcasts, spatial audio, and attention as a craft.",
    description:
      "Hosts and producers debate formats that respect listeners: episode length, chaptering, interactive notes, and why “live” still thrills.",
  },
  {
    title: "Security Habits for Creative Teams",
    summary: "Protecting work without killing flow.",
    description:
      "A security engineer translates threat models into friendly defaults for freelancers and studios—password managers, device hygiene, and safe collaboration.",
  },
  {
    title: "Teaching Yourself a New Medium",
    summary: "How experts stay beginners on purpose.",
    description:
      "A multi-disciplinary creator shares practice logs, deliberate constraints, and the social tricks that make learning public less terrifying.",
  },
  {
    title: "City Design for Everyday Joy",
    summary: "Small public spaces that change how a day feels.",
    description:
      "An urbanist and a landscape architect talk benches, shade, noise, and the design details that make streets humane.",
  },
  {
    title: "Open Source Sustainability",
    summary: "Keeping critical projects alive without heroics.",
    description:
      "Maintainers discuss funding models, governance, and saying no—so popular libraries do not depend on a single exhausted volunteer.",
  },
  {
    title: "What We Got Wrong Last Year",
    summary: "A candid retrospective from the Signal & Noise desk.",
    description:
      "Maya and Jordan review failed experiment formats, guest choices that surprised them, and the editorial principles they are carrying into the next season.",
  },
];

function slugify(title: string, number: number): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `ep-${String(number).padStart(2, "0")}-${base}`;
}

function dateFor(index: number): string {
  // index 0 = oldest, 19 = newest
  const start = new Date("2025-03-01T12:00:00.000Z");
  start.setUTCDate(start.getUTCDate() + index * 14);
  return start.toISOString().slice(0, 10);
}

const durations = [
  "38 min",
  "44 min",
  "51 min",
  "36 min",
  "47 min",
  "42 min",
  "55 min",
  "40 min",
  "49 min",
  "33 min",
  "46 min",
  "52 min",
  "41 min",
  "48 min",
  "39 min",
  "50 min",
  "45 min",
  "37 min",
  "54 min",
  "43 min",
];

export const episodes: Episode[] = topics.map((topic, index) => {
  const number = index + 1;
  const isFeatured = number === 20;
  const hasAudio = number === 20 || number === 19 || number === 15;

  return {
    id: `ep-${String(number).padStart(2, "0")}`,
    slug: slugify(topic.title, number),
    number,
    title: topic.title,
    summary: topic.summary,
    description: topic.description,
    publishedAt: dateFor(index),
    duration: durations[index],
    coverSrc: "/images/cover-default.svg",
    coverAlt: `Cover art for episode ${number}: ${topic.title}`,
    audioSrc: hasAudio ? "/audio/sample.wav" : undefined,
    featured: isFeatured,
  };
});
