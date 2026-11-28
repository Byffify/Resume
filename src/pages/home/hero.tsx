import { Code2, Container, type LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import type { Profile } from "../../content/index.ts";

const phrases: { text: string; icon?: LucideIcon }[] = [
  { text: "an information technology student on the Full-Stack track" },
  { text: "who builds web apps and REST APIs", icon: Code2 },
  { text: "with React, Node.js/Express, and MySQL," },
  { text: "and deploys with Docker.", icon: Container },
];

function Pill({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="mx-1 inline-grid h-[1.15em] w-[2.2em] translate-y-[0.12em] place-items-center rounded-full border border-line bg-surface align-baseline">
      <Icon className="size-[0.55em]" aria-hidden="true" />
    </span>
  );
}

function Phrase({ index, children }: { index: number; children: ReactNode }) {
  return (
    <motion.span
      initial={{ opacity: 0, filter: "blur(6px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.6, delay: 0.1 * index, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.span>
  );
}

export function Hero({ profile }: { profile: Profile }) {
  const firstName = profile.name.split(" ")[0];
  return (
    <section aria-labelledby="hero-heading" className="pt-6 md:pt-14">
      <h1 id="hero-heading" className="max-w-[24ch] text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.25] font-semibold tracking-[-0.028em]">
        <Phrase index={0}>Hi, I&apos;m {firstName}, </Phrase>
        {phrases.map((phrase, index) => (
          <Phrase key={phrase.text} index={index + 1}>
            {phrase.icon && <Pill icon={phrase.icon} />}
            {phrase.text}{" "}
          </Phrase>
        ))}
      </h1>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.6 }} className="mt-8 max-w-[62ch] text-body text-ink-2 md:text-lg">
        <p>
          Co-founded <strong className="font-semibold text-ink">Khonnai</strong>, a stock and billing app for small SMEs, shaped by problems validated with a real shop. Looking to bring product
          thinking and hands-on development to a digital product team.
        </p>
        <p className="mt-3 text-sm text-muted">
          {profile.study} · {profile.location}
        </p>
      </motion.div>
    </section>
  );
}
