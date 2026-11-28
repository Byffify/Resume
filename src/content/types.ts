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

export interface Stat {
  value: string;
  label: string;
}

export type Highlight = ({ kind: "stat" } & Stat) | { kind: "flow"; steps: string[] };

export type ProjectLinkLabel = "Live" | "Code";

export interface Project {
  slug: string;
  title: string;
  kind: string;
  role: string;
  summary: string;
  stack: TechName[];
  links: { label: ProjectLinkLabel; href: string }[];
  highlight: Highlight | null;
}

export interface Experience {
  title: string;
  org: string;
  period: string;
  periodShort: string;
  detail: string;
  stat: Stat | null;
}

export interface SkillGroup {
  name: string;
  items: TechName[];
}

export type YearMonth = string & { readonly __brand: "YearMonth" };
export type CalendarDate = string & { readonly __brand: "CalendarDate" };

export type EventKind = "Competition" | "Seminar" | "Workshop";
export type EventLinkLabel = "Certificate" | "Project" | "Slides";

export interface PortfolioEvent {
  slug: string;
  date: YearMonth;
  title: string;
  kind: EventKind;
  track: string;
  role: string;
  detail: string;
  links: { label: EventLinkLabel; href: string }[];
  photos: { src: string; alt: string }[];
  takeaways: string[];
  credit: { name: string; href: string } | null;
}

export interface Certification {
  slug: string;
  title: string;
  issuer: string;
  date: YearMonth;
  credentialId: string;
  href: string;
}

export type PublishStatus = "draft" | "published";

interface PostFields {
  slug: string;
  date: CalendarDate;
  title: string;
  excerpt: string;
  body: string | null;
}

export type Post = PostFields & ({ status: "published"; href: string } | { status: "draft"; href: string | null });

export interface Note {
  slug: string;
  date: CalendarDate;
  title: string;
  body: string;
  tags: string[];
  status: PublishStatus;
}

export interface Portfolio {
  profile: Profile;
  projects: Project[];
  experience: Experience[];
  events: PortfolioEvent[];
  posts: Post[];
  notes: Note[];
  skills: SkillGroup[];
  certifications: Certification[];
  contacts: ExternalLink[];
}

export type SectionId = "projects" | "experience" | "events" | "posts" | "notes" | "skills" | "certifications" | "contact";
