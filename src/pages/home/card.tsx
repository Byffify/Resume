import { motion } from "motion/react";
import type { ReactNode } from "react";

export function Card({ id, className = "", children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <motion.article
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`group scroll-mt-28 rounded-[var(--radius-card)] border border-line bg-surface p-6 text-ink transition-colors hover:border-hover-line md:p-10 ${className}`}
    >
      {children}
    </motion.article>
  );
}
