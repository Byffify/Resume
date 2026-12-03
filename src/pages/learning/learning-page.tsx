import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router";
import type { Portfolio } from "../../content/index.ts";
import { DraftLabel, Needed } from "../../shell/index.ts";
import { NotFoundPage } from "../not-found/index.ts";
import { learningItems, type LearningItem } from "./learning.ts";

function Body({ item }: { item: LearningItem }) {
  if (item.kind === "Seminar") {
    return (
      <>
        <p className="text-xl leading-relaxed text-ink-2">{item.summary}</p>
        {item.photos.length > 0 && (
          <div className="-mx-4 mt-10 grid grid-cols-2 gap-2 md:-mx-16">
            {item.photos.map((photo, index) => (
              <img key={photo.src} src={photo.src} alt={photo.alt} className={`w-full rounded-2xl object-cover ${index === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]"}`} />
            ))}
          </div>
        )}
        {item.takeaways.length > 0 && (
          <>
            <h2 className="mt-14 text-title font-semibold">What I took away</h2>
            <ol className="mt-6 flex flex-col">
              {item.takeaways.map((takeaway, index) => (
                <li key={takeaway} className="grid grid-cols-[3rem_1fr] gap-2 border-t border-line py-5">
                  <span className="font-serif text-3xl leading-none text-muted italic">{index + 1}</span>
                  <span className="text-lg leading-relaxed">{takeaway}</span>
                </li>
              ))}
            </ol>
          </>
        )}
        {item.credit && (
          <p className="mt-10 text-sm text-muted">
            Photos and takeaways from{" "}
            <a href={item.credit.href} className="inline-flex items-center gap-0.5 text-accent">
              {item.credit.name} <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </p>
        )}
      </>
    );
  }
  if (item.kind === "Article") {
    return (
      <>
        <p className="text-xl leading-relaxed text-ink-2">{item.summary}</p>
        {item.body ? (
          <div className="mt-10 flex flex-col gap-6 text-lg leading-relaxed">
            {item.body.split("\n\n").map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ) : (
          <Needed className="mt-10" what="the full text of this article." />
        )}
      </>
    );
  }
  return (
    <>
      <p className="font-hand text-[1.75rem] leading-snug">{item.body}</p>
      {item.tags.length > 0 && (
        <ul className="mt-8 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <li key={tag} className="rounded-full bg-surface px-3 py-1 text-sm text-muted">
              #{tag}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export function LearningPage({ portfolio }: { portfolio: Portfolio }) {
  const { slug } = useParams();
  const item = learningItems(portfolio).find((candidate) => candidate.slug === slug);

  if (!item) {
    return (
      <NotFoundPage />
    );
  }

  return (
    <article className="mx-auto max-w-[720px] px-4 pt-28 pb-24">
      <Link to="/#learning" className="inline-flex items-center gap-1.5 text-[15px] text-accent">
        <ArrowLeft className="size-4" aria-hidden="true" /> Back to learning
      </Link>
      <p className="mt-10 flex items-center gap-2 font-mono text-xs tracking-widest text-muted uppercase">
        {item.kind} · {item.dateLabel} <DraftLabel status={item.status} />
      </p>
      <h1 className="mt-4 mb-8 text-display font-semibold">{item.title}</h1>
      <Body item={item} />
    </article>
  );
}
