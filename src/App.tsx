import { MotionConfig } from "motion/react";
import { Fragment, type ReactNode } from "react";
import { portfolio, type SectionId } from "./content/index.ts";
import { TechFocusProvider } from "./interaction/index.ts";
import { Certifications } from "./sections/certifications/index.ts";
import { Contact } from "./sections/contact/index.ts";
import { Events } from "./sections/events/index.ts";
import { Experience } from "./sections/experience/index.ts";
import { Hero } from "./sections/hero/index.ts";
import { Notes } from "./sections/notes/index.ts";
import { Posts } from "./sections/posts/index.ts";
import { Projects } from "./sections/projects/index.ts";
import { Skills } from "./sections/skills/index.ts";
import { Footer, Nav, SkipLink, visibleSections } from "./shell/index.ts";
import { ThemeProvider } from "./theme/index.ts";

const sections = visibleSections(portfolio);

export function App() {
  const { profile, projects, experience, events, posts, notes, skills, certifications, contacts } = portfolio;
  const content: Record<SectionId, ReactNode> = {
    projects: <Projects projects={projects} />,
    experience: <Experience experience={experience} />,
    events: <Events events={events} />,
    posts: <Posts posts={posts} />,
    notes: <Notes notes={notes} />,
    skills: <Skills skills={skills} projects={projects} />,
    certifications: <Certifications certifications={certifications} />,
    contact: <Contact profile={profile} contacts={contacts} />,
  };

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <SkipLink />
        <Nav name={profile.name} sections={sections} />
        <main id="main" tabIndex={-1} className="scroll-mt-(--nav-h)">
          <Hero profile={profile} />
          <TechFocusProvider>
            <div className="column flex flex-col gap-10 md:gap-12">
              {sections.map((section) => (
                <Fragment key={section.id}>{content[section.id]}</Fragment>
              ))}
            </div>
          </TechFocusProvider>
        </main>
        <Footer updatedLabel={profile.updatedLabel} />
      </MotionConfig>
    </ThemeProvider>
  );
}
