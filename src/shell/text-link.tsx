import type { ReactNode } from "react";

export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} className={`text-link ${className}`}>
      <span className="draw-line">{children}</span>
    </a>
  );
}
