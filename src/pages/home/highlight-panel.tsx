import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import type { Highlight } from "../../content/index.ts";

export function HighlightPanel({ highlight }: { highlight: Highlight }) {
  if (highlight.kind === "stat") {
    return (
      <div className="flex h-full min-h-48 flex-col justify-end rounded-2xl border border-line bg-bg p-6 transition-transform duration-500 group-hover:-rotate-1 group-hover:scale-[1.02]">
        <p className="font-serif text-6xl leading-none font-semibold md:text-7xl">{highlight.value}</p>
        <p className="mt-3 max-w-[26ch] text-sm text-ink-2">{highlight.label}</p>
      </div>
    );
  }
  return (
    <div className="flex h-full min-h-48 flex-wrap content-center items-center gap-2 rounded-2xl border border-line bg-bg p-6">
      {highlight.steps.map((step, index) => (
        <motion.span
          key={step}
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 * index }}
          className="flex items-center gap-2"
        >
          {index > 0 && <ArrowRight className="size-4 text-muted" aria-hidden="true" />}
          <span className="rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-xs">{step}</span>
        </motion.span>
      ))}
    </div>
  );
}
