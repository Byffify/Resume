import { ChevronRight } from "lucide-react";

export function EventTakeaways({ takeaways }: { takeaways: string[] }) {
  return (
    <details className="group">
      <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-sm font-medium text-ink [&::-webkit-details-marker]:hidden">
        <ChevronRight className="size-4 transition-transform group-open:rotate-90 motion-reduce:transition-none" aria-hidden="true" />
        Key takeaways ({takeaways.length})
      </summary>
      <ol className="mt-3 flex list-decimal flex-col gap-2 pl-9 text-base leading-normal marker:text-muted">
        {takeaways.map((takeaway) => (
          <li key={takeaway}>{takeaway}</li>
        ))}
      </ol>
    </details>
  );
}
