import type { Experience, ExternalLink, Portfolio, Profile, Project, ProjectLinkLabel, SkillGroup, TechName } from "./types.ts";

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

function projectLinkLabel(value: unknown, path: string): ProjectLinkLabel {
  if (value !== "Live" && value !== "Code") fail(path, '"Live" or "Code"');
  return value;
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
  };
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
    skills: list(fields.skills, "skills", skillGroup),
    contacts: list(fields.contacts, "contacts", externalLink),
  };
}
