import { useEffect, useState } from "react";
import type { Profile } from "../../content/index.ts";
import { GitHubMark } from "./projects.tsx";

type CopyState = "idle" | "copied" | "failed";

const copyLabels: Record<CopyState, string> = {
  idle: "Copy email",
  copied: "Copied",
  failed: "Couldn't copy, select it above",
};

export function ContactSection({ profile }: { profile: Profile }) {
  const [copy, setCopy] = useState<CopyState>("idle");
  const linkedIn = profile.links.find((link) => link.label === "LinkedIn");
  const gitHub = profile.links.find((link) => link.label === "GitHub");
  const [user, domain] = profile.email.split("@");

  useEffect(() => {
    if (copy === "idle") return;
    const timer = window.setTimeout(() => setCopy("idle"), 2400);
    return () => window.clearTimeout(timer);
  }, [copy]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
  }

  return (
    <section className="s3 contact" id="contact" aria-labelledby="contact-h">
      <h2 id="contact-h" className="h2-3">
        <span className="pill-word">Contact</span>
      </h2>
      <a className="contact-email link-draw" href={`mailto:${profile.email}`}>
        {user}
        <wbr />@{domain}
      </a>
      <div className="cta-row">
        <button className="btn btn-primary pill-cta" type="button" onClick={copyEmail}>
          {copyLabels[copy]}
        </button>
        {gitHub && (
          <a className="btn btn-gray pill-cta with-icon" href={gitHub.href} target="_blank" rel="noreferrer">
            <GitHubMark />
            GitHub ↗
          </a>
        )}
        {linkedIn && (
          <a className="btn btn-gray pill-cta" href={linkedIn.href} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        )}
        <a className="btn btn-gray pill-cta" href={profile.resumeHref} target="_blank" rel="noreferrer">
          Resume ↗
        </a>
      </div>
      <p className="sr-only" aria-live="polite">
        {copy === "copied" ? "Email copied" : copy === "failed" ? "Couldn't copy the email" : ""}
      </p>
    </section>
  );
}
