import { Link, NavLink } from "react-router";
import type { Profile } from "../content/index.ts";
import "./shell.css";

export function TopNav({ profile }: { profile: Profile }) {
  return (
    <header className="nav">
      <div className="wrap">
        <nav className="nav-links" aria-label="Main">
          <NavLink to="/" end className="nav-link home">
            Home
          </NavLink>
          <Link to="/#projects" className="nav-link">
            Projects
          </Link>
          <Link to="/#toolbox" className="nav-link">
            Toolbox
          </Link>
          <Link to="/#contact" className="nav-link">
            Contact
          </Link>
        </nav>
        <div className="nav-end">
          <a className="btn btn-ghost pill-cta nav-cta" href={profile.resumeHref} target="_blank" rel="noreferrer">
            Resume
          </a>
        </div>
      </div>
    </header>
  );
}
