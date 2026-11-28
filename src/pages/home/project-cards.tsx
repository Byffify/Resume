import { ArrowUpRight } from "lucide-react";
import type { Project } from "../../content/index.ts";
import { Card } from "./card.tsx";
import { HighlightPanel } from "./highlight-panel.tsx";

export function ProjectCards({ projects }: { projects: Project[] }) {
  return (
    <div className="flex flex-col gap-4">
      {projects.map((project, index) => {
        const highlight = project.highlight;
        return (
          <Card key={project.slug} id={project.slug} className={`grid gap-6 md:grid-cols-2 ${index === 0 ? "dark md:min-h-[420px]" : ""} ${index % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""}`}>
            <div className="flex flex-col">
              <p className="font-mono text-xs tracking-wide text-muted uppercase">
                {project.kind} · {project.role}
              </p>
              <h3 className={`mt-3 font-semibold tracking-[-0.022em] ${index === 0 ? "text-display" : "text-title"}`}>{project.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-ink-2">{project.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <li key={tech} className="rounded-full bg-bg px-2.5 py-1 text-xs text-ink-2">
                    {tech}
                  </li>
                ))}
              </ul>
              {project.links.length > 0 && (
                <div className="mt-auto flex gap-2 pt-6">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="inline-flex h-10 items-center gap-1.5 rounded-full bg-bg px-4 text-sm font-medium transition hover:bg-ink hover:text-bg"
                    >
                      {link.label}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
            {highlight && <HighlightPanel highlight={highlight} />}
          </Card>
        );
      })}
    </div>
  );
}
