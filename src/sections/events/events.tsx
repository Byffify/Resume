import type { PortfolioEvent } from "../../content/index.ts";
import { CvRow, formatMonth, SectionFrame, TextLink } from "../../shell/index.ts";

function EventRow({ event }: { event: PortfolioEvent }) {
  const month = formatMonth(event.date);
  return (
    <article>
      <CvRow gutter={<time dateTime={event.date}>{month}</time>} gutterOnMobile={false} gutterOffset="title">
        <div className="flex flex-col gap-1.5">
          <h3 className="text-lg leading-[1.35] font-semibold">{event.title}</h3>
          <p className="text-sm leading-normal font-medium text-ink-2">
            {event.kind} · {event.track}
            <span className="md:hidden"> · {month}</span>
          </p>
          <p className="text-sm leading-normal text-ink-2">{event.role}</p>
          <p className="text-base leading-normal">{event.detail}</p>
          {event.links.length > 0 && (
            <ul className="flex gap-5 text-sm">
              {event.links.map((link) => {
                const internal = link.href.startsWith("#");
                return (
                  <li key={link.href}>
                    <TextLink href={link.href}>
                      {link.label}
                      <span className="sr-only"> for {event.title}</span>{" "}
                      <span className="arrow" aria-hidden="true">
                        {internal ? "→" : "↗"}
                      </span>
                    </TextLink>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </CvRow>
    </article>
  );
}

export function Events({ events }: { events: PortfolioEvent[] }) {
  return (
    <SectionFrame id="events">
      <div className="flex flex-col gap-8 md:gap-10">
        {events.map((event) => (
          <EventRow key={event.slug} event={event} />
        ))}
      </div>
    </SectionFrame>
  );
}
