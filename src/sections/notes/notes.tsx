import type { Note } from "../../content/index.ts";
import { CvRow, DraftLabel, formatDay, SectionFrame } from "../../shell/index.ts";

function NoteRow({ note }: { note: Note }) {
  return (
    <article>
      <CvRow gutter={<time dateTime={note.date}>{formatDay(note.date)}</time>} gutterOnMobile gutterOffset="title">
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <h3 className="text-lg leading-[1.35] font-semibold">{note.title}</h3>
            <DraftLabel status={note.status} />
          </div>
          <p className="text-base leading-normal">{note.body}</p>
          {note.tags.length > 0 && (
            <p className="font-mono text-[13px] leading-[1.6] text-muted md:text-sm">
              <span className="sr-only">Tags: </span>
              {note.tags.join(" / ")}
            </p>
          )}
        </div>
      </CvRow>
    </article>
  );
}

export function Notes({ notes }: { notes: Note[] }) {
  return (
    <SectionFrame id="notes">
      <div className="flex flex-col gap-8 md:gap-10">
        {notes.map((note) => (
          <NoteRow key={note.slug} note={note} />
        ))}
      </div>
    </SectionFrame>
  );
}
