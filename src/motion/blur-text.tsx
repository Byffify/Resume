import { motion, useReducedMotion } from "motion/react";

export function BlurText({ text, delay = 0, stagger = 0.08, duration = 0.6 }: { text: string; delay?: number; stagger?: number; duration?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return text;
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={`${word}-${index}`}>
            {index > 0 && " "}
            <motion.span
              className="inline-block"
              initial={{ filter: "blur(10px)", opacity: 0, y: 8 }}
              animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
              transition={{ duration, delay: delay + index * stagger, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </span>
    </>
  );
}
