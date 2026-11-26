import type { Experience as ExperienceEntry } from "../../content/index.ts";
import { CvRow, SectionFrame } from "../../shell/index.ts";

export function Experience({ experience }: { experience: ExperienceEntry[] }) {
  return (
    <SectionFrame id="experience">
      <div className="flex flex-col gap-8 md:gap-10">
        {experience.map((entry) => (
          <article key={entry.title}>
            <CvRow gutter={entry.periodShort} gutterOnMobile={false} gutterOffset="title">
              <div className="flex flex-col gap-1.5">
                <h3 className="text-lg leading-[1.35] font-semibold">{entry.title}</h3>
                <p className="text-sm leading-normal font-medium text-ink-2">
                  {entry.org}
                  <span className="md:hidden"> · {entry.period}</span>
                </p>
                <p className="text-base leading-normal">{entry.detail}</p>
              </div>
            </CvRow>
          </article>
        ))}
      </div>
    </SectionFrame>
  );
}
