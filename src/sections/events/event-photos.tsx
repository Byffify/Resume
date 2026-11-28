import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { PortfolioEvent } from "../../content/index.ts";

type Photo = PortfolioEvent["photos"][number];

const iconButton =
  "grid size-10 place-items-center rounded-full bg-bg/90 text-ink transition hover:bg-hover active:scale-95 focus-visible:outline-2 focus-visible:outline-ink";

function Lightbox({ photos, index, onMove, onClose }: { photos: Photo[]; index: number; onMove: (index: number) => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const photo = photos[index];
  const step = (delta: number) => onMove((index + delta + photos.length) % photos.length);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  if (!photo) return null;

  return (
    <dialog
      ref={dialog}
      aria-label={`Photo ${index + 1} of ${photos.length}`}
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
      className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/80"
    >
      <figure className="flex flex-col items-center gap-3">
        <img src={photo.src} alt={photo.alt} className="max-h-[80vh] w-auto max-w-[92vw] rounded-md object-contain" />
        <figcaption className="max-w-[92vw] text-center text-sm text-white/85">{photo.alt}</figcaption>
      </figure>
      <div className="mt-3 flex justify-center gap-3">
        {photos.length > 1 && (
          <button type="button" className={iconButton} aria-label="Previous photo" onClick={() => step(-1)}>
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
        )}
        <button type="button" className={iconButton} aria-label="Close" onClick={() => dialog.current?.close()} autoFocus>
          <X className="size-5" aria-hidden="true" />
        </button>
        {photos.length > 1 && (
          <button type="button" className={iconButton} aria-label="Next photo" onClick={() => step(1)}>
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        )}
      </div>
    </dialog>
  );
}

export function EventPhotos({ title, photos }: { title: string; photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <ul className="grid grid-cols-3 gap-2" aria-label={`Photos from ${title}`}>
        {photos.map((photo, index) => (
          <li key={photo.src}>
            <button
              type="button"
              onClick={() => setOpen(index)}
              className="group block w-full overflow-hidden rounded-md bg-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                width={2000}
                height={1333}
                className="aspect-[3/2] w-full object-cover transition duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox photos={photos} index={open} onMove={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
