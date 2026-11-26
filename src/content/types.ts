export type TechName = string & { readonly __brand: "TechName" };

export interface ExternalLink {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  headline: string;
  summary: string;
  study: string;
  location: string;
  email: string;
  resumeHref: string;
  updatedLabel: string;
  links: ExternalLink[];
}

export type ProjectLinkLabel = "Live" | "Code";

export interface Project {
  slug: string;
  title: string;
  kind: string;
  role: string;
  summary: string;
  stack: TechName[];
  links: { label: ProjectLinkLabel; href: string }[];
}

export interface Experience {
  title: string;
  org: string;
  period: string;
  periodShort: string;
  detail: string;
}

export interface SkillGroup {
  name: string;
  items: TechName[];
}

export interface Portfolio {
  profile: Profile;
  projects: Project[];
  experience: Experience[];
  skills: SkillGroup[];
  contacts: ExternalLink[];
}

export type SectionId = "projects" | "experience" | "skills" | "contact";
