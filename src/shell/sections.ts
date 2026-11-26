import type { SectionId } from "../content/index.ts";

export interface SectionEntry {
  id: SectionId;
  label: string;
  heading: string;
  inCompactNav: boolean;
}

export const SECTIONS: readonly SectionEntry[] = [
  { id: "projects", label: "Projects", heading: "Selected projects", inCompactNav: true },
  { id: "experience", label: "Experience", heading: "Experience and activities", inCompactNav: false },
  { id: "skills", label: "Skills", heading: "Skills", inCompactNav: true },
  { id: "contact", label: "Contact", heading: "Contact", inCompactNav: true },
];

export function sectionHeading(id: SectionId): string {
  const entry = SECTIONS.find((section) => section.id === id);
  if (!entry) throw new Error(`Unknown section ${id}`);
  return entry.heading;
}
