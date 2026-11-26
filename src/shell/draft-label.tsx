import type { PublishStatus } from "../content/index.ts";

export function DraftLabel({ status }: { status: PublishStatus }) {
  if (status !== "draft") return null;
  return <span className="inline-flex items-center rounded-[4px] border border-line px-1.5 font-mono text-xs leading-5 text-muted">Draft</span>;
}
