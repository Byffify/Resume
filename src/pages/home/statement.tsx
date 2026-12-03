import { useRef, useState } from "react";
import type { Portfolio } from "../../content/index.ts";
import { AnimatedContent } from "../../react-bits/index.ts";
import { useInViewOnce } from "./hooks.ts";
import { iconOf, orbitStack } from "./look.ts";

const ORBIT_SECONDS = 48;

function proofPoints(portfolio: Portfolio) {
  const projectStat = (slug: string) => {
    const project = portfolio.projects.find((entry) => entry.slug === slug);
    return project?.highlight?.kind === "stat" ? { value: project.highlight.value, title: project.title, label: project.highlight.label } : null;
  };
  const teaching = portfolio.experience.find((entry) => entry.stat);
  return [
    projectStat("khonnai"),
    teaching?.stat ? { value: teaching.stat.value, title: teaching.title.split(",")[0] ?? teaching.title, label: teaching.stat.label } : null,
    projectStat("second-brain"),
  ].filter((point) => point !== null);
}

export function Statement({ portfolio }: { portfolio: Portfolio }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const awake = useInViewOnce(heading);
  const [paused, setPaused] = useState(false);
  const { profile } = portfolio;

  return (
    <section className="s3" aria-labelledby="bring">
      <h2 id="bring" ref={heading} className={`h2-3 statement${awake ? " on" : ""}`}>
        Looking to bring product thinking and hands-on development to a digital product team.
      </h2>
      <div className={`orbit-wrap${paused ? " paused" : ""}`}>
        <div className="ring" />
        <div className="orbit-core">
          <img src="/about/profile.webp" alt={profile.name} />
          <h3>{profile.name}</h3>
          <p>{profile.headline}</p>
        </div>
        {orbitStack.map((name, index) => (
          <span key={name} className="orb" style={{ animationDelay: `${(-ORBIT_SECONDS / orbitStack.length) * index}s` }}>
            <img src={iconOf(name) ?? ""} alt={name} />
          </span>
        ))}
        <button className="round-btn" type="button" aria-pressed={paused} aria-label={paused ? "Play the orbit" : "Pause the orbit"} onClick={() => setPaused((value) => !value)}>
          {paused ? "▶" : "❚❚"}
        </button>
      </div>
      <AnimatedContent className="cols3" distance={40} duration={0.7} stagger={0.1}>
        {proofPoints(portfolio).map((point) => (
          <div key={point.title}>
            <p className="n">{point.value}</p>
            <h3>{point.title}</h3>
            <p>{point.label}</p>
          </div>
        ))}
      </AnimatedContent>
    </section>
  );
}
