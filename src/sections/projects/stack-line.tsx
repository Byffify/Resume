import type { TechName } from "../../content/index.ts";
import { useTechFocus } from "../../interaction/index.ts";

export function StackLine({ stack }: { stack: TechName[] }) {
  const { focus, preview, endPreview, togglePin } = useTechFocus();
  return (
    <p className="font-mono text-[13px] leading-[1.6] text-muted md:text-sm">
      <span className="sr-only">Stack: </span>
      {stack.map((tech, index) => {
        const highlighted = focus?.tech === tech;
        return (
          <span key={tech}>
            {index > 0 && <span aria-hidden="true"> / </span>}
            <button
              type="button"
              aria-pressed={highlighted && focus.pinned}
              onPointerEnter={() => preview(tech)}
              onPointerLeave={() => endPreview(tech)}
              onFocus={() => preview(tech)}
              onBlur={() => endPreview(tech)}
              onClick={() => togglePin(tech)}
              className={`hit cursor-pointer rounded-[3px] transition-[color,background-color,box-shadow] duration-150 hover:text-ink ${
                highlighted ? "bg-highlight text-ink shadow-[0_0_0_3px_var(--color-highlight)]" : ""
              }`}
            >
              {tech}
            </button>
          </span>
        );
      })}
    </p>
  );
}
