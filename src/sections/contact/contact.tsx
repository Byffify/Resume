import type { ReactNode } from "react";
import type { ExternalLink, Profile } from "../../content/index.ts";
import { CvRow, SectionFrame, TextLink } from "../../shell/index.ts";
import { CopyEmail } from "./copy-email.tsx";

function displayUrl(href: string): string {
  const url = new URL(href);
  return `${url.host}${url.pathname}`.replace(/\/$/, "");
}

function ContactRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <CvRow gutter={label} gutterOnMobile gutterOffset="link">
      <div className="flex flex-wrap items-center gap-x-3 pb-2 text-base md:pb-0">{children}</div>
    </CvRow>
  );
}

export function Contact({ profile, contacts }: { profile: Profile; contacts: ExternalLink[] }) {
  return (
    <SectionFrame id="contact">
      <div className="flex flex-col gap-3 md:gap-1">
        <ContactRow label="Email">
          <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>
          <CopyEmail email={profile.email} />
        </ContactRow>
        {contacts.map((link) => (
          <ContactRow key={link.href} label={link.label}>
            <TextLink href={link.href}>{displayUrl(link.href)}</TextLink>
          </ContactRow>
        ))}
        <ContactRow label="Resume">
          <TextLink href={profile.resumeHref}>Download resume</TextLink>
        </ContactRow>
      </div>
    </SectionFrame>
  );
}
