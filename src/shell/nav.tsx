import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { SECTIONS } from "./sections.ts";
import { useActiveSection } from "./use-active-section.ts";

function shortName(name: string): string {
  const [first, ...rest] = name.split(" ");
  const last = rest.at(-1);
  return last ? `${first} ${last[0]}.` : name;
}

export function Nav({ name }: { name: string }) {
  const active = useActiveSection();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 260, damping: 40, restDelta: 0.001 });
  const progress = useReducedMotion() ? scrollYProgress : smoothProgress;

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg">
      <nav aria-label="Sections" className="column flex items-center justify-between py-1 md:py-2.5">
        <a href="#main" className="flex min-h-11 items-center font-serif text-[15px] font-semibold md:text-base" aria-label={`${name}, back to top`}>
          <span className="md:hidden">{shortName(name)}</span>
          <span className="hidden md:inline">{name}</span>
        </a>
        <ul className="flex items-center gap-3.5 md:gap-7">
          {SECTIONS.map((section) => {
            const isActive = active === section.id;
            return (
              <li key={section.id} className={section.inCompactNav ? undefined : "hidden md:block"}>
                <a
                  href={`#${section.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative flex min-h-11 items-center text-sm transition-colors duration-150 hover:text-ink ${isActive ? "text-ink" : "text-muted"}`}
                >
                  {section.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-2.5 h-px bg-ink"
                      transition={{ type: "spring", stiffness: 500, damping: 40 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
      <motion.div aria-hidden="true" style={{ scaleX: progress }} className="absolute inset-x-0 -bottom-px h-px origin-left bg-ink" />
    </header>
  );
}
