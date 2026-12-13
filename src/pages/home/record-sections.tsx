import type { ReactNode } from "react";
import type { Certification, Experience, PortfolioEvent, SkillGroup } from "../../content/index.ts";
import { AnimatedContent } from "../../react-bits/index.ts";
import { formatMonth } from "../../shell/index.ts";
import { iconOf } from "./look.ts";

function Section({ id, title, tone, children }: { id: string; title: string; tone: string; children: ReactNode }) {
  return (
    <section className="s3" id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="h2-3">
        <span className={`pill-word ${tone}`}>{title}</span>
      </h2>
      {children}
    </section>
  );
}

function Triad({ className = "triad", children }: { className?: string; children: ReactNode }) {
  return (
    <AnimatedContent className={className} distance={40} duration={0.7} stagger={0.08}>
      {children}
    </AnimatedContent>
  );
}

function OutLink({ href, children }: { href: string; children: ReactNode }) {
  if (href.startsWith("#")) {
    return (
      <a className="more-link link-draw" href={href}>
        {children}
      </a>
    );
  }
  return (
    <a className="more-link link-draw" href={href} target="_blank" rel="noreferrer">
      {children} ↗
    </a>
  );
}

export function ExperienceSection({ experience }: { experience: Experience[] }) {
  return (
    <Section id="experience" title="Experience" tone="">
      <Triad>
        {experience.flatMap((entry) => [
          <div key={`${entry.title}-head`}>
            <h3>{entry.title}</h3>
            <p>
              {entry.org} · {entry.period}
            </p>
          </div>,
          <div key={`${entry.title}-body`} className="span2">
            <p>{entry.detail}</p>
          </div>,
        ])}
      </Triad>
    </Section>
  );
}

export function CompetitionsSection({ events }: { events: PortfolioEvent[] }) {
  return (
    <Section id="competitions" title="Competitions" tone="coral">
      <Triad>
        {events.map((event) => {
          const roleIsSentence = event.role.includes(";");
          return (
            <div key={event.slug}>
              <h3>{event.title}</h3>
              <p>{roleIsSentence ? `${event.detail} ${event.role}.` : event.detail}</p>
              <p className="meta3">{[formatMonth(event.date), event.track, roleIsSentence ? null : event.role].filter(Boolean).join(" · ")}</p>
              <p className="links3">
                {event.links.map((link) => (
                  <OutLink key={link.href} href={link.href}>
                    {link.label}
                  </OutLink>
                ))}
              </p>
            </div>
          );
        })}
      </Triad>
    </Section>
  );
}

const platforms: Record<string, string> = { "www.coursera.org": "Coursera" };

export function ToolboxSection({ skills, certifications }: { skills: SkillGroup[]; certifications: Certification[] }) {
  return (
    <Section id="toolbox" title="Toolbox" tone="blue">
      <Triad className="triad toolbox">
        {skills.map((group) => (
          <div key={group.name}>
            <h3>{group.name}</h3>
            <div className="tools">
              {group.items.map((item) => {
                const icon = iconOf(item);
                return (
                  <span key={item} className="tool">
                    {icon && <img src={icon} alt="" onError={(event) => (event.currentTarget.hidden = true)} />}
                    {item}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
        {certifications.length > 0 && (
          <div>
            <h3>Certificates</h3>
            <ul className="certs">
              {certifications.map((cert) => (
                <li key={cert.slug}>
                  <a className="link-draw" href={cert.href} target="_blank" rel="noreferrer">
                    {cert.title} ↗
                  </a>
                  <span>{[cert.issuer, platforms[new URL(cert.href).hostname], formatMonth(cert.date)].filter(Boolean).join(" · ")}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Triad>
    </Section>
  );
}
