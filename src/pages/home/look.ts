import type { Project } from "../../content/index.ts";

export type Tone = "neutral" | "yellow" | "blue" | "coral";

interface ProjectLook {
  color: string;
  ink: string;
  tone: Tone;
  short: string;
}

const projectLooks: Record<string, ProjectLook> = {
  khonnai: { color: "var(--marigold)", ink: "#000", tone: "yellow", short: "7/7 issues fixed" },
  "course-registration": { color: "var(--midnight)", ink: "#fff", tone: "neutral", short: "9 study plans" },
  keephub: { color: "var(--sky-wash)", ink: "#000", tone: "blue", short: "Spec → API → React" },
  "second-brain": { color: "var(--coral)", ink: "#000", tone: "neutral", short: "24 sources" },
  "two-cars-waitlist": { color: "var(--sky-tint)", ink: "#000", tone: "coral", short: "Webhook → Sheets → Gmail" },
};

function highlightText(project: Project): string {
  const highlight = project.highlight;
  if (!highlight) return "";
  return highlight.kind === "stat" ? `${highlight.value} ${highlight.label}` : highlight.steps.join(" → ");
}

export function lookOf(project: Project): ProjectLook {
  return projectLooks[project.slug] ?? { color: "var(--sky-tint)", ink: "#000", tone: "neutral", short: highlightText(project) };
}

export function toneClass(tone: Tone): string {
  return tone === "neutral" ? "tag" : `tag ${tone}`;
}

const iconSlugs: Record<string, string> = {
  TypeScript: "typescript",
  JavaScript: "javascript",
  Python: "python",
  Java: "openjdk",
  "HTML/CSS": "html5",
  React: "react",
  "Vue.js": "vuedotjs",
  "Tailwind CSS": "tailwindcss",
  Bootstrap: "bootstrap",
  Figma: "figma",
  "Node.js": "nodedotjs",
  Express: "express",
  "Spring Boot": "springboot",
  Prisma: "prisma",
  MySQL: "mysql",
  Git: "git",
  Docker: "docker",
  Postman: "postman",
  Vercel: "vercel",
  "Claude Code": "claude",
  Make: "make",
  GitHub: "github",
};

export function iconOf(name: string): string | null {
  const slug = iconSlugs[name];
  return slug ? `https://cdn.simpleicons.org/${slug}` : null;
}

export const dockStack = ["React", "TypeScript", "Node.js", "MySQL", "Docker"] as const;
export const orbitStack = ["React", "TypeScript", "Node.js", "Express", "Prisma", "MySQL", "Docker", "Figma"] as const;
