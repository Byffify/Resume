import { useReducedMotion } from "motion/react";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import type { Project } from "../../content/index.ts";
import { lookOf, toneClass } from "./look.ts";

interface Wires {
  width: number;
  height: number;
  inputs: string[];
  output: string;
}

function measureWires(hub: HTMLElement, buttons: HTMLElement[], core: HTMLElement, detail: HTMLElement): Wires {
  const box = hub.getBoundingClientRect();
  const center = core.getBoundingClientRect();
  const cx = center.left - box.left + center.width / 2;
  const cy = center.top - box.top + center.height / 2;
  const target = detail.getBoundingClientRect();
  const inputs = buttons.map((button) => {
    const rect = button.getBoundingClientRect();
    const x = rect.right - box.left;
    const y = rect.top - box.top + rect.height / 2;
    const mx = (x + cx) / 2;
    return `M${x},${y} C${mx},${y} ${mx},${cy} ${cx},${cy}`;
  });
  const output = `M${cx},${cy} L${target.left - box.left},${target.top - box.top + target.height / 2}`;
  return { width: box.width, height: box.height, inputs, output };
}

function Highlight({ project }: { project: Project }) {
  const look = lookOf(project);
  const highlight = project.highlight;
  if (!highlight) return null;
  if (highlight.kind === "stat") {
    return (
      <div className="hi" style={{ background: look.color, color: look.ink }}>
        <p className="stat-num">{highlight.value}</p>
        <p className="stat-label">{highlight.label}</p>
      </div>
    );
  }
  return (
    <div className="hi" style={{ background: look.color }}>
      <div className="board">
        {highlight.steps.map((step, index) => (
          <div key={step} className="board-col">
            <span className="col-name">Step {index + 1}</span>
            <div className="task">{step}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectsHub({ projects }: { projects: Project[] }) {
  const { hash } = useLocation();
  const reduce = useReducedMotion() ?? false;
  const prefix = useId();
  const [active, setActive] = useState(0);
  const [wires, setWires] = useState<Wires | null>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLElement>(null);
  const buttonRefs = useRef<HTMLButtonElement[]>([]);
  const current = projects[active] ?? projects[0];

  useEffect(() => {
    const index = projects.findIndex((project) => `#${project.slug}` === hash);
    if (index >= 0) setActive(index);
  }, [hash, projects]);

  useLayoutEffect(() => {
    const hub = hubRef.current;
    const core = coreRef.current;
    const detail = detailRef.current;
    if (!hub || !core || !detail) return;
    const draw = () => setWires(measureWires(hub, buttonRefs.current, core, detail));
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(hub);
    void document.fonts.ready.then(draw);
    return () => observer.disconnect();
  }, [active]);

  if (!current) return null;
  const look = lookOf(current);
  const wireId = (index: number) => `${prefix}-wire-${index}`;

  return (
    <div className="hub" ref={hubRef}>
      {wires && (
        <svg className="lines" aria-hidden="true" viewBox={`0 0 ${wires.width} ${wires.height}`}>
          {wires.inputs.map((d, index) => (
            <path key={projects[index]?.slug ?? index} id={wireId(index)} className={index === active ? "on" : undefined} d={d} />
          ))}
          <path id={`${prefix}-wire-out`} className="on" d={wires.output} />
          {!reduce && (
            <>
              <circle key={`in-${active}`} r="3.5">
                <animateMotion dur="1.6s" repeatCount="indefinite" rotate="auto">
                  <mpath href={`#${wireId(active)}`} />
                </animateMotion>
              </circle>
              <circle r="3.5">
                <animateMotion dur="1.2s" begin="0.8s" repeatCount="indefinite">
                  <mpath href={`#${prefix}-wire-out`} />
                </animateMotion>
              </circle>
            </>
          )}
        </svg>
      )}
      <div className="src">
        {projects.map((project, index) => {
          const projectLook = lookOf(project);
          return (
            <button
              key={project.slug}
              id={project.slug}
              ref={(button) => {
                if (button) buttonRefs.current[index] = button;
              }}
              type="button"
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            >
              <span className="chip" style={{ background: projectLook.color, color: projectLook.ink }}>
                {project.title[0]}
              </span>
              <span>
                <b>{project.title}</b>
                <small>
                  {project.kind} · {project.role}
                </small>
              </span>
              <span aria-hidden="true">›</span>
            </button>
          );
        })}
      </div>
      <div className="core" aria-hidden="true" ref={coreRef}>
        BK
      </div>
      <article key={current.slug} className="detail" aria-live="polite" ref={detailRef}>
        <div className="tags">
          <span className={toneClass(look.tone)}>{current.kind}</span>
          <span className="role">{current.role}</span>
        </div>
        <h3>{current.title}</h3>
        <p>{current.summary}</p>
        <div className="tags">
          {current.stack.map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
        </div>
        {current.links.length > 0 && (
          <div className="links">
            {current.links.map((link) => (
              <a key={link.href} className="btn btn-outline" href={link.href} target="_blank" rel="noreferrer">
                {link.label} ↗
              </a>
            ))}
          </div>
        )}
        <Highlight project={current} />
      </article>
    </div>
  );
}
