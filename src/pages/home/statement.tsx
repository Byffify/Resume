import { useRef } from "react";
import { useInViewOnce } from "./hooks.ts";

export function Statement() {
  const line = useRef<HTMLParagraphElement>(null);
  const awake = useInViewOnce(line);

  return (
    <p ref={line} className={`h2-3 statement${awake ? " on" : ""}`}>
      Looking to bring product thinking and hands-on development to a digital product team.
    </p>
  );
}
