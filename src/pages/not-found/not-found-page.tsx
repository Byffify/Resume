import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-[720px] px-4 pt-40 pb-32">
      <p className="font-mono text-xs tracking-widest text-muted uppercase">404</p>
      <h1 className="mt-4 text-display font-semibold">This page isn&apos;t here.</h1>
      <Link to="/" className="mt-8 inline-flex items-center gap-1.5 text-accent">
        <ArrowLeft className="size-4" aria-hidden="true" /> Back home
      </Link>
    </div>
  );
}
