import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const NAME_ENTRANCE_SECONDS = 0.5;
const RISE_STAGGER_SECONDS = 0.08;

export function Rise({ order, className, children }: { order: number; className?: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: NAME_ENTRANCE_SECONDS + order * RISE_STAGGER_SECONDS, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
