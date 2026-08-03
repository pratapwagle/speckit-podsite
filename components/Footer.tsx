import Link from "next/link";
import { show } from "@/data/show";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-ink-deep">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-display text-base font-semibold text-white">
            {show.name}
          </p>
          <p className="mt-1 max-w-md text-sm text-white/55">{show.tagline}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <Link
            href="/episodes/"
            className="text-white/70 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Episodes
          </Link>
          <Link
            href="/about/"
            className="text-white/70 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            About
          </Link>
          <Link
            href="/faq/"
            className="text-white/70 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            FAQ
          </Link>
        </nav>
      </div>
      <div className="border-t border-white/5 py-4 text-center text-xs text-white/40">
        Mock demo site · No live podcast feed · Built as a static experience
      </div>
    </footer>
  );
}
