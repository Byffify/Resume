import type { Project } from "../../content/index.ts";
import { shotOf, toneClass, toneOf, type Shot } from "./look.ts";

export function GitHubMark() {
  return (
    <svg className="gh-mark" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"
      />
    </svg>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (project.links.length === 0) return null;
  return (
    <div className="project-links">
      {project.links.map((link) => (
        <a key={link.href} className="btn btn-outline" href={link.href} target="_blank" rel="noreferrer">
          {link.label === "Code" ? (
            <>
              <GitHubMark />
              GitHub ↗
            </>
          ) : (
            `${link.label} ↗`
          )}
        </a>
      ))}
    </div>
  );
}

function Stack({ project }: { project: Project }) {
  return (
    <div className="tags">
      {project.stack.map((tech) => (
        <span key={tech} className="tag">
          {tech}
        </span>
      ))}
    </div>
  );
}

function FeaturedProject({ project, shot }: { project: Project; shot: Shot }) {
  return (
    <article id={project.slug} className="feature" aria-labelledby={`${project.slug}-h`}>
      <a className="shot" href={shot.href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
        <span className="shot-bar">
          <i />
          <i />
          <i />
          {shot.host && <span>{shot.host}</span>}
        </span>
        <img src={shot.src} width={960} height={600} loading="lazy" decoding="async" alt="" />
      </a>
      <div className="feature-body">
        <div className="tags">
          <span className={toneClass(toneOf(project))}>{project.kind}</span>
          <span className="role">{project.role}</span>
        </div>
        <h3 id={`${project.slug}-h`}>{project.title}</h3>
        <p>{project.summary}</p>
        <Stack project={project} />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <li id={project.slug} className="project-row">
      <div>
        <h3>{project.title}</h3>
        <p className="role">
          {project.kind} · {project.role}
        </p>
      </div>
      <div className="project-row-body">
        <p>{project.summary}</p>
        <Stack project={project} />
        <ProjectLinks project={project} />
      </div>
    </li>
  );
}

export function Projects({ projects }: { projects: Project[] }) {
  const featured = projects.flatMap((project) => {
    const shot = shotOf(project);
    return shot ? [{ project, shot }] : [];
  });
  const rest = projects.filter((project) => !shotOf(project));
  return (
    <>
      <div className="features reveal">
        {featured.map(({ project, shot }) => (
          <FeaturedProject key={project.slug} project={project} shot={shot} />
        ))}
      </div>
      {rest.length > 0 && (
        <ul className="project-rows reveal">
          {rest.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </ul>
      )}
    </>
  );
}
