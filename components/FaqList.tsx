import type { FAQItem } from "@/lib/types";

interface FaqListProps {
  items: FAQItem[];
}

export function FaqList({ items }: FaqListProps) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details
          key={item.id}
          className="group rounded-2xl border border-white/10 bg-panel/60 px-5 py-4 open:border-accent/30 open:bg-panel"
        >
          <summary className="cursor-pointer list-none font-display text-base font-semibold text-white marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
            <span className="flex items-start justify-between gap-4">
              <span>{item.question}</span>
              <span
                aria-hidden
                className="mt-0.5 text-accent transition group-open:rotate-45"
              >
                +
              </span>
            </span>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-white/65">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
