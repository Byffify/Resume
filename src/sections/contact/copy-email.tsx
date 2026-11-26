import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

type CopyState = "idle" | "copied" | "failed";

const LABEL: Record<CopyState, string> = { idle: "Copy", copied: "Copied", failed: "Copy failed" };
const ANNOUNCEMENT: Record<CopyState, string> = { idle: "", copied: "Email address copied", failed: "Could not copy the email address" };

function CopyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
      <path d="M10.5 5.5V3.5A1 1 0 0 0 9.5 2.5H3.5A1 1 0 0 0 2.5 3.5V9.5A1 1 0 0 0 3.5 10.5H5.5" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <path d="M3 8.5L6.5 12L13 4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<CopyState>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md px-2.5 text-sm font-medium text-muted transition-[color,background-color,transform] duration-150 hover:bg-[#f3f3f3] hover:text-ink active:scale-[0.98]"
      >
        <span className="relative inline-flex size-4 items-center justify-center">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.span
              key={state === "copied" ? "check" : "copy"}
              className="inline-flex"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.15 }}
            >
              {state === "copied" ? <CheckIcon /> : <CopyIcon />}
            </motion.span>
          </AnimatePresence>
        </span>
        <span>
          {LABEL[state]}
          <span className="sr-only"> email address</span>
        </span>
      </button>
      <span className="sr-only" role="status">
        {ANNOUNCEMENT[state]}
      </span>
    </>
  );
}
