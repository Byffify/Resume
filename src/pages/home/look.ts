import type { Project } from "../../content/index.ts";

export type Tone = "neutral" | "yellow" | "blue" | "coral";

const projectTones: Record<string, Tone> = {
  khonnai: "yellow",
  keephub: "blue",
  "two-cars-waitlist": "coral",
};

export function toneOf(project: Project): Tone {
  return projectTones[project.slug] ?? "neutral";
}

const shots: Record<string, string> = {
  khonnai: "/projects/khonnai.webp",
  keephub: "/projects/keephub.webp",
  "course-registration": "/projects/course-registration.webp",
};

export interface Shot {
  src: string;
  href: string;
  host: string | null;
}

export function shotOf(project: Project): Shot | null {
  const src = shots[project.slug];
  const live = project.links.find((link) => link.label === "Live");
  const code = project.links.find((link) => link.label === "Code");
  if (!src) return null;
  if (live) return { src, href: live.href, host: new URL(live.href).host };
  if (code) return { src, href: code.href, host: null };
  return null;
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
