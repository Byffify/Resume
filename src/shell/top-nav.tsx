import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import type { Profile } from "../content/index.ts";
import { ThemeToggle } from "../theme/index.ts";

const pages = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About me" },
] as const;

const linkClass = "relative inline-flex h-9 items-center gap-1 px-3 text-[15px] font-medium whitespace-nowrap sm:px-4";

export function TopNav({ profile }: { profile: Profile }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b backdrop-blur-xl transition-colors duration-300 ${scrolled ? "border-line bg-bg/80" : "border-transparent bg-bg/0"}`}>
      <div className="mx-auto grid h-16 max-w-[1080px] grid-cols-[auto_1fr_auto] items-center gap-2 px-4 md:grid-cols-[1fr_auto_1fr] md:px-6">
        <Link to="/" className="grid size-9 place-items-center rounded-full bg-ink text-[13px] font-semibold tracking-tight text-bg" aria-label={`${profile.name}, home`}>
          BK
        </Link>

        <nav aria-label="Main" className="justify-self-center">
          <ul className="flex items-center">
            {pages.map((page) => (
              <li key={page.to}>
                <NavLink to={page.to} end className={linkClass}>
                  {({ isActive }) => (
                    <>
                      {isActive && <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full bg-surface" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
                      <span className="relative">{page.label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
            <li>
              <a href={profile.resumeHref} className={`${linkClass} rounded-full transition-colors hover:bg-surface`}>
                Resume
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>

        <div className="justify-self-end">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
