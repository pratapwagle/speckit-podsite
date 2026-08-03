interface AudioPlayerProps {
  src: string;
  title: string;
}

export function AudioPlayer({ src, title }: AudioPlayerProps) {
  return (
    <div className="rounded-2xl border border-edge bg-ink-deep/90 p-4 sm:p-5">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-subtle">
        Play episode
      </p>
      <audio
        controls
        preload="metadata"
        className="w-full accent-accent"
        aria-label={`Audio player for ${title}`}
      >
        <source src={src} type="audio/wav" />
        Your browser does not support the audio element.
      </audio>
    </div>
  );
}
