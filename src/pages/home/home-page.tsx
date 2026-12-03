import type { Portfolio } from "../../content/index.ts";
import { Hero } from "./hero.tsx";
import "./home.css";
import { LearningSection } from "./learning-carousel.tsx";
import { ProjectsHub } from "./projects-hub.tsx";
import { CertificatesSection, CompetitionsSection, ExperienceSection, ToolboxSection } from "./record-sections.tsx";
import { Statement } from "./statement.tsx";
import { Workspace } from "./workspace.tsx";

export function HomePage({ portfolio }: { portfolio: Portfolio }) {
  return (
    <div className="wrap">
      <section>
        <Hero profile={portfolio.profile} />
        <Workspace portfolio={portfolio} />
      </section>
      <Statement portfolio={portfolio} />
      <section className="s3" id="projects" aria-labelledby="projects-h">
        <h2 id="projects-h" className="h2-3">
          <span className="pill-word yellow">Projects</span>
        </h2>
        <ProjectsHub projects={portfolio.projects} />
      </section>
      <ExperienceSection experience={portfolio.experience} />
      <CompetitionsSection events={portfolio.events.filter((event) => event.kind === "Competition")} />
      <LearningSection portfolio={portfolio} />
      <ToolboxSection skills={portfolio.skills} />
      <CertificatesSection certifications={portfolio.certifications} />
    </div>
  );
}
