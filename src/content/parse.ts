import type {
  CalendarDate,
  Certification,
  PortfolioEvent,
  EventKind,
  EventLinkLabel,
  Experience,
  Highlight,
  ExternalLink,
  Note,
  Portfolio,
  Post,
  Profile,
  Project,
  ProjectLinkLabel,
  PublishStatus,
  SkillGroup,
  Stat,
  TechName,
  YearMonth,
} from "./types.ts";

type Fields = Record<string, unknown>;

function fail(path: string, expected: string): never {
  throw new Error(`virtual:portfolio: ${path} should be ${expected}`);
}

function record(value: unknown, path: string): Fields {
  if (typeof value !== "object" || value === null || Array.isArray(value)) fail(path, "an object");
  return value as Fields;
}

function list<T>(value: unknown, path: string, item: (value: unknown, path: string) => T): T[] {
  if (!Array.isArray(value)) fail(path, "an array");
  return value.map((entry, index) => item(entry, `${path}[${index}]`));
}

function text(value: unknown, path: string): string {
  if (typeof value !== "string" || value.trim() === "") fail(path, "a non-empty string");
  return value;
}

function techName(value: unknown, path: string): TechName {
  return text(value, path) as TechName;
}

function oneOf<const T extends string>(options: readonly T[]) {
  return (value: unknown, path: string): T => {
    if (!options.includes(value as T)) fail(path, options.map((option) => `"${option}"`).join(" or "));
    return value as T;
  };
}

const projectLinkLabel = oneOf<ProjectLinkLabel>(["Live", "Code"]);
const eventKind = oneOf<EventKind>(["Competition", "Seminar", "Workshop"]);
const eventLinkLabel = oneOf<EventLinkLabel>(["Certificate", "Project", "Slides"]);
const publishStatus = oneOf<PublishStatus>(["draft", "published"]);

function yearMonth(value: unknown, path: string): YearMonth {
  const date = text(value, path);
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(date)) fail(path, "a YYYY-MM date");
  return date as YearMonth;
}

function calendarDate(value: unknown, path: string): CalendarDate {
  const date = text(value, path);
  if (!/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(date)) fail(path, "a YYYY-MM-DD date");
  return date as CalendarDate;
}

function externalLink(value: unknown, path: string): ExternalLink {
  const fields = record(value, path);
  return { label: text(fields.label, `${path}.label`), href: text(fields.href, `${path}.href`) };
}

function profile(value: unknown, path: string): Profile {
  const fields = record(value, path);
  const field = (key: string) => text(fields[key], `${path}.${key}`);
  return {
    name: field("name"),
    headline: field("headline"),
    summary: field("summary"),
    study: field("study"),
    location: field("location"),
    email: field("email"),
    resumeHref: field("resumeHref"),
    updatedLabel: field("updatedLabel"),
    links: list(fields.links, `${path}.links`, externalLink),
  };
}

function project(value: unknown, path: string): Project {
  const fields = record(value, path);
  const field = (key: string) => text(fields[key], `${path}.${key}`);
  return {
    slug: field("slug"),
    title: field("title"),
    kind: field("kind"),
    role: field("role"),
    summary: field("summary"),
    stack: list(fields.stack, `${path}.stack`, techName),
    links: list(fields.links, `${path}.links`, (link, linkPath) => {
      const linkFields = record(link, linkPath);
      return { label: projectLinkLabel(linkFields.label, `${linkPath}.label`), href: text(linkFields.href, `${linkPath}.href`) };
    }),
    highlight: highlight(fields, path),
  };
}

function stat(value: unknown, path: string): Stat | null {
  if (value === null) return null;
  const fields = record(value, path);
  return { value: text(fields.value, `${path}.value`), label: text(fields.label, `${path}.label`) };
}

function highlight(fields: Fields, path: string): Highlight | null {
  const projectStat = stat(fields.stat, `${path}.stat`);
  const steps = list(fields.flow, `${path}.flow`, text);
  if (projectStat && steps.length > 0) fail(path, "a stat or a flow, not both");
  if (projectStat) return { kind: "stat", ...projectStat };
  return steps.length > 0 ? { kind: "flow", steps } : null;
}

function experience(value: unknown, path: string): Experience {
  const fields = record(value, path);
  const field = (key: string) => text(fields[key], `${path}.${key}`);
  return {
    title: field("title"),
    org: field("org"),
    period: field("period"),
    periodShort: field("periodShort"),
    detail: field("detail"),
    stat: stat(fields.stat, `${path}.stat`),
  };
}

function event(value: unknown, path: string): PortfolioEvent {
  const fields = record(value, path);
  const field = (key: string) => text(fields[key], `${path}.${key}`);
  return {
    slug: field("slug"),
    date: yearMonth(fields.date, `${path}.date`),
    title: field("title"),
    kind: eventKind(fields.kind, `${path}.kind`),
    track: field("track"),
    role: field("role"),
    detail: field("detail"),
    links: list(fields.links, `${path}.links`, (link, linkPath) => {
      const linkFields = record(link, linkPath);
      return { label: eventLinkLabel(linkFields.label, `${linkPath}.label`), href: text(linkFields.href, `${linkPath}.href`) };
    }),
    photos: list(fields.photos, `${path}.photos`, (photo, photoPath) => {
      const photoFields = record(photo, photoPath);
      return { src: text(photoFields.src, `${photoPath}.src`), alt: text(photoFields.alt, `${photoPath}.alt`) };
    }),
    takeaways: list(fields.takeaways, `${path}.takeaways`, text),
    credit: credit(fields.credit, `${path}.credit`),
  };
}

function credit(value: unknown, path: string): PortfolioEvent["credit"] {
  if (value === null) return null;
  const fields = record(value, path);
  return { name: text(fields.name, `${path}.name`), href: text(fields.href, `${path}.href`) };
}

function certification(value: unknown, path: string): Certification {
  const fields = record(value, path);
  const field = (key: string) => text(fields[key], `${path}.${key}`);
  return {
    slug: field("slug"),
    title: field("title"),
    issuer: field("issuer"),
    date: yearMonth(fields.date, `${path}.date`),
    credentialId: field("credentialId"),
    href: field("href"),
  };
}

function post(value: unknown, path: string): Post {
  const fields = record(value, path);
  const field = (key: string) => text(fields[key], `${path}.${key}`);
  const base = { slug: field("slug"), date: calendarDate(fields.date, `${path}.date`), title: field("title"), excerpt: field("excerpt"), body: fields.body === null ? null : field("body") };
  const status = publishStatus(fields.status, `${path}.status`);
  if (status === "published") return { ...base, status, href: field("href") };
  return { ...base, status, href: fields.href === null ? null : field("href") };
}

function note(value: unknown, path: string): Note {
  const fields = record(value, path);
  const field = (key: string) => text(fields[key], `${path}.${key}`);
  return {
    slug: field("slug"),
    date: calendarDate(fields.date, `${path}.date`),
    title: field("title"),
    body: field("body"),
    tags: list(fields.tags, `${path}.tags`, text),
    status: publishStatus(fields.status, `${path}.status`),
  };
}

function skillGroup(value: unknown, path: string): SkillGroup {
  const fields = record(value, path);
  return { name: text(fields.name, `${path}.name`), items: list(fields.items, `${path}.items`, techName) };
}

export function parsePortfolio(value: unknown): Portfolio {
  const fields = record(value, "root");
  return {
    profile: profile(fields.profile, "profile"),
    projects: list(fields.projects, "projects", project),
    experience: list(fields.experience, "experience", experience),
    events: list(fields.events, "events", event),
    posts: list(fields.posts, "posts", post),
    notes: list(fields.notes, "notes", note),
    skills: list(fields.skills, "skills", skillGroup),
    certifications: list(fields.certifications, "certifications", certification),
    contacts: list(fields.contacts, "contacts", externalLink),
  };
}
