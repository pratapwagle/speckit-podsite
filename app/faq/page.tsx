import type { Metadata } from "next";
import { FaqList } from "@/components/FaqList";
import { faqItems } from "@/data/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Signal & Noise.",
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        Help
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        Frequently asked questions
      </h1>
      <p className="mt-4 text-base text-white/60">
        Quick answers about listening, schedule, and how the show works. Expand
        any question to read more.
      </p>
      <div className="mt-10">
        <FaqList items={faqItems} />
      </div>
    </div>
  );
}
