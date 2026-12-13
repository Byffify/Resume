import { useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Link } from "react-router";
import type { Portfolio } from "../../content/index.ts";
import { learningItems, readHref, type LearningItem } from "../learning/index.ts";
import { mountCarousel, type CarouselControl } from "./carousel-engine.ts";
import { useMediaQuery } from "./hooks.ts";

const GAP = 240;

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={direction === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}

function PlayPause({ playing }: { playing: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {playing ? (
        <>
          <rect x="6" y="5" width="4" height="14" rx="1" />
          <rect x="14" y="5" width="4" height="14" rx="1" />
        </>
      ) : (
        <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
      )}
    </svg>
  );
}

function Gallery({ photos }: { photos: { src: string; alt: string }[] }) {
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;

  const go = (delta: number) => {
    const element = track.current;
    if (!element) return;
    const index = Math.round(element.scrollLeft / element.clientWidth) + delta;
    const wrapped = (index + photos.length) % photos.length;
    element.scrollTo({ left: wrapped * element.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") go(-1);
    if (event.key === "ArrowRight") go(1);
  };

  return (
    <div className="gal" onKeyDown={onKeyDown}>
      <div className="gal-track" ref={track}>
        {photos.map((photo) => (
          <img key={photo.src} src={photo.src} alt={photo.alt} />
        ))}
      </div>
      <button className="gal-btn prev" type="button" aria-label="Previous photo" onClick={() => go(-1)}>
        <Chevron direction="left" />
      </button>
      <button className="gal-btn next" type="button" aria-label="Next photo" onClick={() => go(1)}>
        <Chevron direction="right" />
      </button>
    </div>
  );
}

function readLabel(item: LearningItem): string {
  if (item.kind === "Seminar") return item.takeaways.length > 0 ? `Read ${item.takeaways.length} takeaways` : "Read more";
  return item.kind === "Note" ? "Read the note" : "Read the article";
}

function summaryOf(item: LearningItem): string {
  if (item.kind === "Note") return item.body.split(/\n\s*\n/)[0] ?? item.body;
  return item.summary;
}

function Card({ item }: { item: LearningItem }) {
  return (
    <article className="cc-card">
      {item.kind === "Seminar" && item.photos.length > 0 && <Gallery photos={item.photos} />}
      <div className="cc-body">
        <h3>{item.title}</h3>
        <p>{summaryOf(item)}</p>
        <p className="meta3">
          {item.kind} · {item.dateLabel}
        </p>
        <p className="links3">
          <Link className="more-link link-draw" to={readHref(item.slug)}>
            {readLabel(item)} →
          </Link>
        </p>
      </div>
    </article>
  );
}

function OrbitCarousel({ items, renderCard }: { items: LearningItem[]; renderCard: (item: LearningItem) => ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const camera = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const control = useRef<CarouselControl | null>(null);
  const stoppedRef = useRef(false);
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    const parts = [root.current, view.current, stage.current, camera.current, ring.current];
    const [rootEl, viewEl, stageEl, cameraEl, ringEl] = parts;
    if (!rootEl || !viewEl || !stageEl || !cameraEl || !ringEl) return;
    const slots = Array.from(ringEl.children).filter((node): node is HTMLElement => node instanceof HTMLElement);
    const cards = slots.map((slot) => slot.firstElementChild).filter((node): node is HTMLElement => node instanceof HTMLElement);
    const mounted = mountCarousel({ root: rootEl, view: viewEl, stage: stageEl, camera: cameraEl, ring: ringEl, slots, cards }, GAP, setActive);
    control.current = mounted;
    mounted.setStopped(stoppedRef.current);
    return () => {
      mounted.destroy();
      control.current = null;
    };
  }, [items]);

  const toggleStopped = () => {
    const next = !stopped;
    stoppedRef.current = next;
    setStopped(next);
    control.current?.setStopped(next);
  };

  const pad = (value: number) => String(value).padStart(2, "0");

  return (
    <div className="cc is-3d" ref={root} tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Notes and events">
      <div className="cc-view" ref={view}>
        <div className="cc-stage" ref={stage}>
          <div className="cc-camera" ref={camera}>
            <div className="cc-ring" ref={ring}>
              {items.map((item, index) => (
                <div key={item.slug} className={index === active ? "cc-slot on" : "cc-slot"} data-cc-index={index}>
                  {renderCard(item)}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="cc-bar">
        <button type="button" className="gal-btn" aria-label="Previous card" onClick={() => control.current?.step(-1)}>
          <Chevron direction="left" />
        </button>
        <span className="cc-count" aria-live="polite">
          {pad(active + 1)} / {pad(items.length)}
        </span>
        <button type="button" className="gal-btn" aria-label="Next card" onClick={() => control.current?.step(1)}>
          <Chevron direction="right" />
        </button>
        <button type="button" className="gal-btn cc-toggle" aria-label={stopped ? "Play the carousel" : "Pause the carousel"} onClick={toggleStopped}>
          <PlayPause playing={!stopped} />
        </button>
      </div>
    </div>
  );
}

export function LearningSection({ portfolio }: { portfolio: Portfolio }) {
  const items = useMemo(() => learningItems(portfolio).filter((item) => item.status === "published"), [portfolio]);
  const orbit = useMediaQuery("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
  const renderCard = (item: LearningItem) => <Card item={item} />;

  return (
    <section className="s3" id="learning" aria-labelledby="learning-h">
      <h2 id="learning-h" className="h2-3 learning-title">
        I share my knowledge and experience as I <span className="pill-word yellow">learn</span>.
      </h2>
      {orbit ? (
        <OrbitCarousel items={items} renderCard={renderCard} />
      ) : (
        <div className="cc" role="region" aria-label="Notes and events">
          {items.map((item) => (
            <Card key={item.slug} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}
