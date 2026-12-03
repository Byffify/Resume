import { Fragment } from "react";
import type { Profile } from "../content/index.ts";
import "./shell.css";

export function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <span>
          © 2026 {profile.name} · {profile.updatedLabel} · Icons: Simple Icons
        </span>
        <span>
          {profile.links.map((link, index) => (
            <Fragment key={link.href}>
              {index > 0 && " · "}
              <a className="link-draw" href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            </Fragment>
          ))}
        </span>
      </div>
    </footer>
  );
}
