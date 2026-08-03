import type { Metadata } from "next";
import Link from "next/link";
import { HostCard } from "@/components/HostCard";
import { show } from "@/data/show";

export const metadata: Metadata = {
  title: "About",
  description: `About ${show.name} and the hosts behind the show.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        About the show
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        Why {show.name} exists
      </h1>
      <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
        {show.description}
      </p>
      <p className="mt-4 text-base leading-relaxed text-white/60">
        This site is a static demo with embedded mock episodes—no live feed, no
        database—so you can experience the full marketing and listening journey
        end to end.
      </p>

      <section className="mt-12" aria-labelledby="hosts-heading">
        <h2
          id="hosts-heading"
          className="font-display text-2xl font-semibold text-white"
        >
          Hosts
        </h2>
        <ul className="mt-6 space-y-4">
          {show.hosts.map((host) => (
            <li key={host.id}>
              <HostCard host={host} />
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-10">
        <Link
          href="/episodes/"
          className="inline-flex rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-ink hover:bg-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Start listening
        </Link>
      </p>
    </div>
  );
}
