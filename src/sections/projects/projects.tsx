import type { Project } from "../../content/index.ts";
import { useTechFocus } from "../../interaction/index.ts";
import { CvRow, SectionFrame, TextLink } from "../../shell/index.ts";
import { FocusStatus } from "./focus-status.tsx";
import { StackLine } from "./stack-line.tsx";

function ProjectRow({ project, dimmed }: { project: Project; dimmed: boolean }) {
  return (
    <article id={project.slug} className={`group scroll-mt-[calc(var(--nav-h)+24px)] transition-opacity duration-200 ${dimmed ? "opacity-35" : "opacity-100"}`}>
      <CvRow gutter={project.kind} gutterOnMobile={false} gutterOffset="title">
        <div className="flex flex-col gap-1.5">
          <h3 className="text-lg leading-[1.35] font-semibold">
            <span className="draw-line draw-line-quiet draw-line-group">{project.title}</span>
          </h3>
          <p className="text-sm leading-normal font-medium text-ink-2">
            {project.role}
            <span className="md:hidden"> · {project.kind}</span>
          </p>
          <p className="text-base leading-normal">{project.summary}</p>
          <div>
            <StackLine stack={project.stack} />
            {project.links.length > 0 && (
              <ul className="flex gap-5 text-sm">
                {project.links.map((link) => (
                  <li key={link.href}>
                    <TextLink href={link.href}>
                      {link.label}
                      <span className="sr-only"> {project.title}</span>{" "}
                      <span className="arrow" aria-hidden="true">
                        ↗
                      </span>
                    </TextLink>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </CvRow>
    </article>
  );
}

export function Projects({ projects }: { projects: Project[] }) {
  const { focus } = useTechFocus();
  return (
    <SectionFrame id="projects">
      <div className="flex flex-col gap-8 md:gap-10">
        {projects.map((project) => (
          <ProjectRow key={project.slug} project={project} dimmed={focus !== null && !project.stack.includes(focus.tech)} />
        ))}
      </div>
      <FocusStatus projects={projects} />
    </SectionFrame>
  );
}
