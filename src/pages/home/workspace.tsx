import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import type { Portfolio } from "../../content/index.ts";
import { GradualBlur } from "../../react-bits/index.ts";
import { dockStack, iconOf, lookOf, toneClass } from "./look.ts";

const CYCLE_MS = 9000;
const EXIT_MS = 600;

const sideLinks = [
  { href: "#projects", glyph: "▦", label: "Projects" },
  { href: "#experience", glyph: "◎", label: "Experience" },
  { href: "#competitions", glyph: "⚑", label: "Competitions" },
  { href: "#learning", glyph: "✎", label: "Learning" },
  { href: "#toolbox", glyph: "⚒", label: "Toolbox" },
] as const;

function TypedName({ name, instant }: { name: string; instant: boolean }) {
  const [shown, setShown] = useState(instant ? name.length : 0);

  useEffect(() => {
    if (instant) return;
    let count = 0;
    let timer = window.setTimeout(function step() {
      count += 1;
      setShown(count);
      if (count < name.length) timer = window.setTimeout(step, 45);
    }, 1600);
    return () => window.clearTimeout(timer);
  }, [name, instant]);

  return (
    <h2>
      <span>{name.slice(0, shown)}</span>
      {!instant && <span className={shown >= name.length ? "caret done" : "caret"} />}
    </h2>
  );
}

export function Workspace({ portfolio }: { portfolio: Portfolio }) {
  const reduce = useReducedMotion() ?? false;
  const [paused, setPaused] = useState(reduce);
  const [run, setRun] = useState(0);
  const [exiting, setExiting] = useState(false);
  const { profile, projects } = portfolio;
  const elsewhere = profile.links.filter((link) => link.label === "GitHub" || link.label === "LinkedIn");

  useEffect(() => {
    if (paused) return;
    let replay = 0;
    const exit = window.setTimeout(() => {
      setExiting(true);
      replay = window.setTimeout(() => {
        setExiting(false);
        setRun((value) => value + 1);
      }, EXIT_MS);
    }, CYCLE_MS);
    return () => {
      window.clearTimeout(exit);
      window.clearTimeout(replay);
    };
  }, [paused, run]);

  return (
    <div className="stage-frame">
      <div key={run} className={`stage${exiting ? " exit" : ""}${paused ? " paused" : ""}`}>
        <div className="app" role="img" aria-label={`Workspace view listing ${profile.name.split(" ")[0]}'s ${projects.length} projects`}>
          <aside className="app-side">
            <span className="who">
              <img src="/about/profile.webp" alt="" />
              {profile.name}
            </span>
            <span className="label">Work</span>
            {sideLinks.map((link) => (
              <a key={link.href} href={link.href} className={link.href === "#projects" ? "on" : undefined}>
                {link.glyph} {link.label}
              </a>
            ))}
            <span className="label">Elsewhere</span>
            {elsewhere.map((link) => {
              const icon = iconOf(link.label);
              return (
                <a key={link.href} href={link.href}>
                  {icon ? <img className="ic" src={icon} alt="" /> : <span className="ic-text">in</span>}
                  {link.label}
                </a>
              );
            })}
          </aside>
          <div className="app-main">
            <div className="app-top">
              <span>{profile.name}</span>
              <span className="status">
                <span className="dot" />
                Open to work
              </span>
            </div>
            <div className="cover">
              <img src="/about/city.webp" alt="" />
            </div>
            <div className="doc">
              <img className="icon" src="/about/profile.webp" alt="" />
              <TypedName name={profile.name} instant={reduce} />
              <dl className="props">
                <dt>Role</dt>
                <dd>{profile.headline}</dd>
                <dt>Study</dt>
                <dd>{profile.study}</dd>
                <dt>Location</dt>
                <dd>{profile.location}</dd>
              </dl>
              <table className="db3">
                <thead>
                  <tr>
                    <th>Project</th>
                    <th>Type</th>
                    <th>Role</th>
                    <th>Highlight</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((project) => {
                    const look = lookOf(project);
                    return (
                      <tr key={project.slug}>
                        <td>{project.title}</td>
                        <td>
                          <span className={toneClass(look.tone)}>{project.kind}</span>
                        </td>
                        <td>{project.role}</td>
                        <td>{look.short}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <GradualBlur position="bottom" target="parent" height="5rem" strength={1.5} layers={8} tint="rgba(255, 255, 255, 0.7)" zIndex={2} />
        </div>
        <div className="dock" aria-label="Main stack">
          {dockStack.map((name) => (
            <span key={name} title={name}>
              <img src={iconOf(name) ?? ""} alt={name} />
            </span>
          ))}
        </div>
      </div>
      <button className="stage-pause" type="button" aria-pressed={paused} aria-label={paused ? "Play the animation" : "Pause the animation"} onClick={() => setPaused((value) => !value)}>
        {paused ? "▶" : "❚❚"}
      </button>
    </div>
  );
}
