import { useRef, useState } from "react";
import type { Portfolio } from "../../content/index.ts";
import { useInViewOnce } from "./hooks.ts";
import { iconOf, orbitStack } from "./look.ts";

const ORBIT_SECONDS = 48;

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
    </section>
  );
}
