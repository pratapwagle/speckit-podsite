import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-start px-4 py-20 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        404
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold text-fg">
        Page not found
      </h1>
      <p className="mt-4 text-base text-muted">
        That episode or page is not in the mock catalog. Head back to the home
        page or browse all episodes.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent hover:bg-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Go home
        </Link>
        <Link
          href="/episodes/"
          className="inline-flex rounded-full border border-edge-strong px-5 py-2.5 text-sm font-semibold text-fg hover:bg-chip focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Browse episodes
        </Link>
      </div>
    </div>
  );
}
