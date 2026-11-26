import type { Certification } from "../../content/index.ts";
import { CvRow, formatMonth, SectionFrame, TextLink } from "../../shell/index.ts";

function CertificationRow({ certification }: { certification: Certification }) {
  const month = formatMonth(certification.date);
  return (
    <article>
      <CvRow gutter={<time dateTime={certification.date}>{month}</time>} gutterOnMobile={false} gutterOffset="title">
        <div className="flex flex-col gap-1.5">
          <h3 className="text-lg leading-[1.35] font-semibold">{certification.title}</h3>
          <p className="font-mono text-[13px] leading-[1.6] text-muted md:text-sm">
            {certification.issuer} · Credential {certification.credentialId}
            <span className="md:hidden"> · {month}</span>
          </p>
          <p className="text-sm">
            <TextLink href={certification.href}>
              Verify
              <span className="sr-only"> {certification.title}</span>{" "}
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </TextLink>
          </p>
        </div>
      </CvRow>
    </article>
  );
}

export function Certifications({ certifications }: { certifications: Certification[] }) {
  return (
    <SectionFrame id="certifications">
      <div className="flex flex-col gap-8 md:gap-10">
        {certifications.map((certification) => (
          <CertificationRow key={certification.slug} certification={certification} />
        ))}
      </div>
    </SectionFrame>
  );
}
