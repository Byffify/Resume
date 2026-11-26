import type { ReactNode } from "react";

export function CvRow({
  gutter,
  gutterOnMobile,
  gutterOffset,
  children,
}: {
  gutter: ReactNode;
  gutterOnMobile: boolean;
  gutterOffset: "title" | "text" | "link";
  children: ReactNode;
}) {
  const offset = { title: "md:pt-[3px]", text: "md:pt-0.5", link: "md:pt-3" }[gutterOffset];
  return (
    <div className="flex flex-col gap-1 md:flex-row md:gap-8">
      <div className={`${gutterOnMobile ? "" : "hidden md:block"} text-sm leading-normal text-muted tabular-nums md:w-gutter md:shrink-0 ${offset}`}>{gutter}</div>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
