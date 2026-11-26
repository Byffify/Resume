import type { ReactNode } from "react";
import type { SectionId } from "../content/index.ts";
import { sectionHeading } from "./sections.ts";

export function headingId(id: SectionId): string {
  return `${id}-heading`;
}

export function SectionFrame({ id, children }: { id: SectionId; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={headingId(id)} className="scroll-mt-(--nav-h) border-t border-line pt-10 md:pt-12">
      <h2 id={headingId(id)} tabIndex={-1} className="mb-5 font-serif text-2xl leading-[1.2] font-normal md:mb-6 md:text-[28px]">
        {sectionHeading(id)}
      </h2>
      {children}
    </section>
  );
}
