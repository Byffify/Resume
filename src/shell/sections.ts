import type { Portfolio, SectionId } from "../content/index.ts";

export interface SectionEntry {
  id: SectionId;
  label: string;
  heading: string;
  hasContent: (portfolio: Portfolio) => boolean;
}

export const SECTIONS: readonly SectionEntry[] = [
  { id: "projects", label: "Projects", heading: "Selected projects", hasContent: (portfolio) => portfolio.projects.length > 0 },
  { id: "experience", label: "Experience", heading: "Experience and activities", hasContent: (portfolio) => portfolio.experience.length > 0 },
  { id: "events", label: "Events", heading: "Events", hasContent: (portfolio) => portfolio.events.length > 0 },
  { id: "posts", label: "Posts", heading: "Posts", hasContent: (portfolio) => portfolio.posts.length > 0 },
  { id: "notes", label: "Notes", heading: "Notes", hasContent: (portfolio) => portfolio.notes.length > 0 },
  { id: "skills", label: "Skills", heading: "Skills", hasContent: (portfolio) => portfolio.skills.length > 0 },
  { id: "certifications", label: "Certifications", heading: "Certifications", hasContent: (portfolio) => portfolio.certifications.length > 0 },
  { id: "contact", label: "Contact", heading: "Contact", hasContent: () => true },
];

export function visibleSections(portfolio: Portfolio): readonly SectionEntry[] {
  return SECTIONS.filter((section) => section.hasContent(portfolio));
}

export function sectionHeading(id: SectionId): string {
  const entry = SECTIONS.find((section) => section.id === id);
  if (!entry) throw new Error(`Unknown section ${id}`);
  return entry.heading;
}
