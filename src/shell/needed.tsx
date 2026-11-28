import { PenLine } from "lucide-react";

export function Needed({ what, className = "" }: { what: string; className?: string }) {
  if (!import.meta.env.DEV) return null;
  return (
    <p className={`flex items-start gap-2 rounded-2xl border-2 border-dashed border-accent/50 bg-accent/5 p-4 text-sm text-accent ${className}`}>
      <PenLine className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <span>
        <strong className="font-semibold">Needs your input:</strong> {what}
      </span>
    </p>
  );
}
