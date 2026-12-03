import type { Portfolio, PortfolioEvent, PublishStatus } from "../../content/index.ts";
import { formatDay, formatMonth } from "../../shell/index.ts";

interface Base {
  slug: string;
  title: string;
  dateLabel: string;
  status: PublishStatus;
}

export type LearningItem =
  | (Base & { kind: "Seminar"; summary: string; photos: PortfolioEvent["photos"]; takeaways: string[]; credit: PortfolioEvent["credit"] })
  | (Base & { kind: "Article"; summary: string; body: string | null })
  | (Base & { kind: "Note"; body: string; tags: string[] });

export function learningItems(portfolio: Portfolio): LearningItem[] {
  return [
    ...portfolio.events
      .filter((event) => event.kind !== "Competition")
      .map((event): LearningItem => ({
        kind: "Seminar",
        slug: event.slug,
        title: event.title,
        dateLabel: formatMonth(event.date),
        status: "published",
        summary: event.detail,
        photos: event.photos,
        takeaways: event.takeaways,
        credit: event.credit,
      })),
    ...portfolio.posts.map((post): LearningItem => ({ kind: "Article", slug: post.slug, title: post.title, dateLabel: formatDay(post.date), status: post.status, summary: post.excerpt, body: post.body })),
    ...portfolio.notes.map((note): LearningItem => ({ kind: "Note", slug: note.slug, title: note.title, dateLabel: formatDay(note.date), status: note.status, body: note.body, tags: note.tags })),
  ];
}

export function readHref(slug: string) {
  return `/learning/${slug}`;
}
