import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router";
import type { Experience, PortfolioEvent } from "../../content/index.ts";
import { DraftLabel, formatMonth } from "../../shell/index.ts";
import { readHref, type LearningItem } from "../learning/index.ts";

const MotionLink = motion.create(Link);

const rise = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -10% 0px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

export function ExperienceQuote({ experience }: { experience: Experience[] }) {
  return (
    <div className="flex flex-col gap-10">
      {experience.map((item) => (
        <motion.article key={item.title} {...rise} className="grid gap-6 border-t border-ink pt-8 md:grid-cols-[minmax(0,280px)_1fr] md:gap-12">
          {item.stat && (
            <div>
              <p className="font-serif text-[6rem] leading-[0.85] italic">{item.stat.value}</p>
              <p className="mt-3 text-sm text-muted">{item.stat.label}</p>
            </div>
          )}
          <div>
            <p className="font-mono text-xs tracking-widest text-muted uppercase">
              {item.org} · {item.periodShort}
            </p>
            <h3 className="mt-3 text-title font-semibold">{item.title}</h3>
            <p className="mt-4 text-body text-ink-2">{item.detail}</p>
          </div>
        </motion.article>
      ))}
    </div>
  );
}

export function CompetitionBoard({ events }: { events: PortfolioEvent[] }) {
  return (
    <ol className="border-t border-line">
      {events.map((event, index) => (
        <motion.li key={event.slug} {...rise} transition={{ ...rise.transition, delay: 0.08 * index }} className="group border-b border-line">
          <div className="grid gap-3 rounded-2xl px-2 py-6 transition-colors hover:bg-surface md:grid-cols-[110px_1fr_auto] md:items-start md:gap-8 md:px-4">
            <p className="font-mono text-sm text-muted">{formatMonth(event.date)}</p>
            <div>
              <h3 className="text-xl font-semibold tracking-[-0.015em]">{event.title}</h3>
              <p className="mt-1 text-sm text-muted">
                {event.track} · <span className="text-ink">{event.role}</span>
              </p>
              <p className="mt-3 max-w-[60ch] text-body text-ink-2">{event.detail}</p>
            </div>
            {event.links.length > 0 && (
              <div className="flex gap-2 md:flex-col md:items-end">
                {event.links.map((link) => (
                  <a key={link.href} href={link.href} className="inline-flex items-center gap-1 text-[15px] text-accent hover:underline">
                    {link.label}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </motion.li>
      ))}
    </ol>
  );
}

function SeminarCard({ item }: { item: Extract<LearningItem, { kind: "Seminar" }> }) {
  const cover = item.photos[0];
  return (
    <Link to={readHref(item.slug)} className="group relative flex min-h-[420px] overflow-hidden rounded-[var(--radius-card)] md:col-span-2 md:row-span-2">
      {cover && <img src={cover.src} alt="" className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-[1.04]" />}
      <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
      <span className="relative mt-auto flex flex-col p-7 text-white">
        <span className="font-mono text-xs tracking-widest text-white/70 uppercase">
          {item.kind} · {item.dateLabel}
        </span>
        <span className="mt-2 text-title font-semibold">{item.title}</span>
        <span className="mt-2 max-w-[52ch] text-white/80">{item.summary}</span>
        <span className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-medium">
          Read {item.takeaways.length} takeaways <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}

function ArticleCard({ item }: { item: Extract<LearningItem, { kind: "Article" }> }) {
  return (
    <Link to={readHref(item.slug)} className="group flex flex-col border-t-2 border-ink pt-5">
      <span className="flex items-center gap-2 font-mono text-xs tracking-widest text-muted uppercase">
        Article · {item.dateLabel} <DraftLabel status={item.status} />
      </span>
      <span className="mt-3 text-2xl leading-tight font-semibold tracking-[-0.02em] group-hover:underline">{item.title}</span>
      <span className="mt-3 line-clamp-3 text-ink-2">{item.summary}</span>
      <span className="mt-4 inline-flex items-center gap-1 text-[15px] text-accent">
        Read <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}

function NoteCard({ item, index }: { item: Extract<LearningItem, { kind: "Note" }>; index: number }) {
  return (
    <MotionLink
      to={readHref(item.slug)}
      whileHover={{ rotate: 0, y: -4 }}
      initial={{ rotate: index % 2 ? 1.5 : -1.5 }}
      className="flex flex-col rounded-md bg-surface-2 p-6 shadow-[0_12px_30px_-18px_rgb(0_0_0/0.4)]"
    >
      <span className="flex items-center gap-2 font-mono text-[11px] tracking-widest text-muted uppercase">
        Note · {item.dateLabel} <DraftLabel status={item.status} />
      </span>
      <span className="mt-3 font-hand text-2xl leading-snug">{item.title}</span>
      <span className="mt-2 line-clamp-2 text-sm text-ink-2">{item.body}</span>
    </MotionLink>
  );
}

export function LearningShelf({ items }: { items: LearningItem[] }) {
  let noteIndex = 0;
  return (
    <div className="grid gap-x-6 gap-y-10 md:grid-cols-3">
      {items.map((item) => {
        if (item.kind === "Seminar") return <SeminarCard key={item.slug} item={item} />;
        if (item.kind === "Article") return <ArticleCard key={item.slug} item={item} />;
        return <NoteCard key={item.slug} item={item} index={noteIndex++} />;
      })}
    </div>
  );
}
