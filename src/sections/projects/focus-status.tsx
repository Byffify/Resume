import { AnimatePresence, motion } from "motion/react";
import type { Project } from "../../content/index.ts";
import { useTechFocus } from "../../interaction/index.ts";

export function FocusStatus({ projects }: { projects: Project[] }) {
  const { focus, clear } = useTechFocus();
  const count = focus ? projects.filter((project) => project.stack.includes(focus.tech)).length : 0;
  const message = focus ? `${focus.tech}: ${count} ${count === 1 ? "project" : "projects"}` : "";

  return (
    <>
      <p className="sr-only" aria-live="polite">
        {message}
      </p>
      <AnimatePresence>
        {focus?.pinned && (
          <motion.div
            key="focus-status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-x-0 bottom-4 z-20 flex justify-center px-6 md:bottom-6"
          >
            <div className="pointer-events-auto flex items-center gap-3 rounded-full bg-ink py-1 pr-1.5 pl-5 text-sm text-bg shadow-[0_8px_24px_rgb(0_0_0/0.18)]">
              <span aria-hidden="true">{message}</span>
              <button
                type="button"
                onClick={clear}
                className="min-h-11 cursor-pointer rounded-full px-4 font-medium transition-colors duration-150 hover:bg-white/15 focus-visible:outline-white"
              >
                Clear
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
