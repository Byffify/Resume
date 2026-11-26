import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef } from "react";
import type { SectionId } from "../content/index.ts";
import { ThemeToggle } from "../theme/index.ts";
import type { SectionEntry } from "./sections.ts";
import { useActiveSection } from "./use-active-section.ts";

const ROW_FADE_PX = 32;

function shortName(name: string): string {
  const [first, ...rest] = name.split(" ");
  const last = rest.at(-1);
  return last ? `${first} ${last[0]}.` : name;
}

function useActiveLinkInView(active: SectionId | null, reduceMotion: boolean) {
  const rowRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const row = rowRef.current;
    const link = active ? row?.querySelector<HTMLElement>(`a[href="#${active}"]`) : null;
    if (!row || !link || row.scrollWidth <= row.clientWidth) return;
    const start = link.getBoundingClientRect().left - row.getBoundingClientRect().left + row.scrollLeft;
    const end = start + link.offsetWidth;
    if (start >= row.scrollLeft && end <= row.scrollLeft + row.clientWidth - ROW_FADE_PX) return;
    row.scrollTo({ left: Math.max(0, start - ROW_FADE_PX), behavior: reduceMotion ? "auto" : "smooth" });
  }, [active, reduceMotion]);

  return rowRef;
}

export function Nav({ name, sections }: { name: string; sections: readonly SectionEntry[] }) {
  const active = useActiveSection(sections);
  const reduceMotion = useReducedMotion() ?? false;
  const rowRef = useActiveLinkInView(active, reduceMotion);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 260, damping: 40, restDelta: 0.001 });
  const progress = reduceMotion ? scrollYProgress : smoothProgress;

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg">
      <nav aria-label="Sections" className="column flex items-center gap-2 md:gap-5 md:py-1.5">
        <a href="#main" className="flex min-h-11 shrink-0 items-center font-serif text-[15px] font-semibold md:text-base" aria-label={`${name}, back to top`}>
          <span className="md:hidden">{shortName(name)}</span>
          <span className="hidden md:inline">{name}</span>
        </a>
        <ul
          ref={rowRef}
          className="flex min-w-0 flex-1 items-center gap-4 overflow-x-auto overscroll-x-contain p-1 [scrollbar-width:none] mask-r-from-[calc(100%-32px)] md:gap-5 md:mask-none [&::-webkit-scrollbar]:hidden"
        >
          {sections.map((section) => {
            const isActive = active === section.id;
            return (
              <li key={section.id} className="shrink-0 last:pr-8 md:first:ml-auto md:last:pr-0">
                <a
                  href={`#${section.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative flex min-h-11 items-center text-sm whitespace-nowrap transition-colors duration-150 hover:text-ink ${isActive ? "text-ink" : "text-muted"}`}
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
        <ThemeToggle />
      </nav>
      <motion.div aria-hidden="true" style={{ scaleX: progress }} className="absolute inset-x-0 -bottom-px h-px origin-left bg-ink" />
    </header>
  );
}
