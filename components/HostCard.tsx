import Image from "next/image";
import type { Host } from "@/lib/types";

interface HostCardProps {
  host: Host;
}

export function HostCard({ host }: HostCardProps) {
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-panel/70 p-6 sm:flex-row sm:items-start">
      {host.imageSrc ? (
        <Image
          src={host.imageSrc}
          alt={host.imageAlt ?? host.name}
          width={96}
          height={96}
          className="h-24 w-24 shrink-0 rounded-2xl object-cover ring-1 ring-white/10"
        />
      ) : null}
      <div className="min-w-0">
        <h3 className="font-display text-xl font-semibold text-white">
          {host.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-white/65">{host.bio}</p>
      </div>
    </article>
  );
}
