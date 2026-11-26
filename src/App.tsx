import { MotionConfig } from "motion/react";
import { portfolio } from "./content/index.ts";
import { TechFocusProvider } from "./interaction/index.ts";
import { Contact } from "./sections/contact/index.ts";
import { Experience } from "./sections/experience/index.ts";
import { Hero } from "./sections/hero/index.ts";
import { Projects } from "./sections/projects/index.ts";
import { Skills } from "./sections/skills/index.ts";
import { Footer, Nav, SkipLink } from "./shell/index.ts";

export function App() {
  const { profile, projects, experience, skills, contacts } = portfolio;
  return (
    <MotionConfig reducedMotion="user">
      <SkipLink />
      <Nav name={profile.name} />
      <main id="main" tabIndex={-1} className="scroll-mt-(--nav-h)">
        <Hero profile={profile} />
        <TechFocusProvider>
          <div className="column flex flex-col gap-10 md:gap-12">
            <Projects projects={projects} />
            <Experience experience={experience} />
            <Skills skills={skills} projects={projects} />
            <Contact profile={profile} contacts={contacts} />
          </div>
        </TechFocusProvider>
      </main>
      <Footer updatedLabel={profile.updatedLabel} />
    </MotionConfig>
  );
}
