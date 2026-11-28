import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useState, type ReactNode } from "react";
import type { Portfolio } from "../../content/index.ts";
import { CompetitionBoard, ExperienceQuote, LearningShelf } from "./feed-cards.tsx";
import { learningItems } from "../learning/index.ts";
import { ProjectCards } from "./project-cards.tsx";

type FeedId = "projects" | "experience" | "competitions" | "learning";
type Filter = "all" | FeedId;

interface FeedSection {
  id: FeedId;
  chip: string;
  statement: ReactNode;
  content: ReactNode;
  count: number;
}

function feedSections(portfolio: Portfolio): FeedSection[] {
  const competitions = portfolio.events.filter((event) => event.kind === "Competition");
  const learning = learningItems(portfolio);
  return [
    {
      id: "projects",
      chip: "Projects",
      statement: "Projects",
      content: <ProjectCards projects={portfolio.projects} />,
      count: portfolio.projects.length,
    },
    {
      id: "experience",
      chip: "Experience",
      statement: "Experience",
      content: <ExperienceQuote experience={portfolio.experience} />,
      count: portfolio.experience.length,
    },
    {
      id: "competitions",
      chip: "Competitions",
      statement: "Competitions",
      content: <CompetitionBoard events={competitions} />,
      count: competitions.length,
    },
    {
      id: "learning",
      chip: "Learning",
      statement: "I share my knowledge and experience as I learn.",
      content: <LearningShelf items={learning} />,
      count: learning.length,
    },
  ];
}

export function HomeFeed({ portfolio }: { portfolio: Portfolio }) {
  const [filter, setFilter] = useState<Filter>("all");
  const sections = feedSections(portfolio).filter((section) => section.count > 0);
  const chips: { id: Filter; label: string }[] = [{ id: "all", label: "All" }, ...sections.map((section) => ({ id: section.id, label: section.chip }))];
  const shown = sections.filter((section) => filter === "all" || section.id === filter);

  return (
    <div id="work" className="scroll-mt-24">
      <LayoutGroup>
        <div role="group" aria-label="Filter sections" className="sticky top-16 z-30 -mx-4 flex gap-2 overflow-x-auto [scrollbar-width:none] bg-bg/85 px-4 py-3 backdrop-blur-md md:-mx-6 md:px-6">
          {chips.map((chip) => {
            const active = filter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(chip.id)}
                className={`relative h-10 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors ${active ? "border-ink text-bg" : "border-line text-ink hover:border-hover-line"}`}
              >
                {active && <motion.span layoutId="chip-active" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
                <span className="relative">{chip.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col gap-24">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((section) => (
              <motion.section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-heading`}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="scroll-mt-32"
              >
                <h2 id={`${section.id}-heading`} className="mb-10 max-w-[24ch] text-title font-semibold">
                  {section.statement}
                </h2>
                {section.content}
              </motion.section>
            ))}
          </AnimatePresence>
        </div>
      </LayoutGroup>
    </div>
  );
}
