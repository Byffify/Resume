import { Link } from "react-router";

export function Footer({ name, updatedLabel }: { name: string; updatedLabel: string }) {
  return (
    <footer className="mx-auto max-w-[1080px] px-4 pb-12 md:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-sm text-muted">
        <p>
          © 2026 {name} · {updatedLabel}
        </p>
        <Link to="/design-system" className="hover:text-ink">
          Design system
        </Link>
      </div>
    </footer>
  );
}
