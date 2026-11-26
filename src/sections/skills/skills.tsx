import { useReducedMotion } from "motion/react";
import type { Project, SkillGroup, TechName } from "../../content/index.ts";
import { useTechFocus } from "../../interaction/index.ts";
import { CvRow, headingId, SectionFrame } from "../../shell/index.ts";

function showInProjects(reduceMotion: boolean) {
  document.getElementById("projects")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  document.getElementById(headingId("projects"))?.focus({ preventScroll: true });
}

export function Skills({ skills, projects }: { skills: SkillGroup[]; projects: Project[] }) {
  const { focus, pin } = useTechFocus();
  const reduceMotion = useReducedMotion() ?? false;
  const usedInProjects = new Set<TechName>(projects.flatMap((project) => project.stack));

  return (
    <SectionFrame id="skills">
      <div className="flex flex-col gap-4">
        {skills.map((group) => (
          <CvRow key={group.name} gutter={group.name} gutterOnMobile gutterOffset="text">
            <p className="text-base leading-normal">
              {group.items.map((tech, index) => (
                <span key={tech}>
                  {index > 0 && ", "}
                  {usedInProjects.has(tech) ? (
                    <button
                      type="button"
                      aria-pressed={focus?.pinned === true && focus.tech === tech}
                      aria-label={`${tech}, show projects`}
                      onClick={() => {
                        pin(tech);
                        showInProjects(reduceMotion);
                      }}
                      className="hit cursor-pointer underline decoration-rest-underline decoration-dotted underline-offset-4 transition-colors duration-150 hover:decoration-ink hover:decoration-solid aria-pressed:decoration-ink aria-pressed:decoration-solid"
                    >
                      {tech}
                    </button>
                  ) : (
                    tech
                  )}
                </span>
              ))}
            </p>
          </CvRow>
        ))}
      </div>
    </SectionFrame>
  );
}
