import { useEffect, useState } from "react";
import type { SectionId } from "../content/index.ts";
import type { SectionEntry } from "./sections.ts";

export function useActiveSection(sections: readonly SectionEntry[]): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    const visible = new Map<SectionId, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) visible.set(entry.target.id as SectionId, entry.isIntersecting);
        const current = sections.filter((section) => visible.get(section.id)).at(-1);
        setActive(current?.id ?? null);
      },
      { rootMargin: "0px 0px -40% 0px" },
    );
    for (const section of sections) {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [sections]);

  return active;
}
