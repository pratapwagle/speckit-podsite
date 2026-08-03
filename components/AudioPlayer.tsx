interface AudioPlayerProps {
  src: string;
  title: string;
}

export function AudioPlayer({ src, title }: AudioPlayerProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-ink-deep/80 p-4 sm:p-5">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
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
