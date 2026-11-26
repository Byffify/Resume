import type { Profile } from "../../content/index.ts";
import { BlurText, Rise } from "../../motion/index.ts";
import { TextLink } from "../../shell/index.ts";

export function Hero({ profile }: { profile: Profile }) {
  return (
    <header className="column pt-12 pb-10 md:pt-28 md:pb-12">
      <div className="flex flex-col gap-5 md:gap-6">
        <h1 className="font-serif text-[44px] leading-[1.05] font-semibold tracking-[-0.025em] md:text-[68px]">
          <BlurText text={profile.name} />
        </h1>
        <Rise order={0}>
          <p className="text-lg leading-[1.4] text-muted md:text-[21px]">{profile.headline}</p>
        </Rise>
        <Rise order={1}>
          <p className="text-sm leading-normal text-muted">
            {profile.study} · {profile.location}
          </p>
        </Rise>
        <Rise order={2}>
          <p className="max-w-[600px] text-base leading-normal md:text-[17px]">{profile.summary}</p>
        </Rise>
        <Rise order={3} className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <a href={`mailto:${profile.email}`} className="btn btn-solid">
            Email me
          </a>
          <a href={profile.resumeHref} className="btn btn-outline">
            Download resume
          </a>
          <ul className="flex basis-full items-center gap-6 text-[15px] md:ml-5 md:basis-auto md:gap-3">
            {profile.links.map((link) => (
              <li key={link.href}>
                <TextLink href={link.href}>{link.label}</TextLink>
              </li>
            ))}
          </ul>
        </Rise>
      </div>
    </header>
  );
}
