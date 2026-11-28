import { ArrowRight } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { chosenFonts } from "../../theme/index.ts";

const colors: { token: string; use: string }[] = [
  { token: "bg", use: "Page background" },
  { token: "surface", use: "Cards, tiles, hover rows" },
  { token: "surface-2", use: "Notes, pressed states" },
  { token: "line", use: "Borders and dividers" },
  { token: "muted", use: "Labels, metadata, quiet text" },
  { token: "ink-2", use: "Body text" },
  { token: "ink", use: "Headings, primary buttons" },
  { token: "accent", use: "Links, focus ring, selection" },
  { token: "success", use: "Open to work status" },
];

const typeScale: { name: string; className: string; spec: string; sample: string }[] = [
  { name: "Display", className: "text-display font-semibold", spec: "36–56px · 600 · -3% tracking", sample: "Fullstack developer." },
  { name: "Title", className: "text-title font-semibold", spec: "24–34px · 600 · -2.2% tracking", sample: "Competitions" },
  { name: "Body", className: "text-body text-ink-2", spec: "17px · 400 · 1.5 line height", sample: "I build web apps in React and TypeScript, and APIs in Node.js with Express and Prisma." },
  { name: "Label", className: "font-mono text-xs tracking-widest text-muted uppercase", spec: "12px mono · uppercase · wide tracking", sample: "Startup · Co-founder and CTO" },
  { name: "Accent", className: "font-serif text-4xl italic", spec: "Serif italic · one or two words per heading", sample: "about me" },
  { name: "Hand", className: "font-hand text-2xl", spec: "Handwriting · one line per section at most", sample: "Investing · Football · Games" },
];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="grid gap-8 border-t border-line py-16 md:grid-cols-[200px_1fr]">
      <h2 className="font-mono text-xs tracking-widest text-muted uppercase">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

function Swatch({ token, use }: { token: string; use: string }) {
  const [hex, setHex] = useState({ light: "", dark: "" });
  useEffect(() => {
    const read = (dark: boolean) => {
      const probe = document.createElement("div");
      if (dark) probe.className = "dark";
      document.body.append(probe);
      const value = getComputedStyle(probe).getPropertyValue(`--color-${token}`).trim();
      probe.remove();
      return value;
    };
    setHex({ light: read(false), dark: read(true) });
  }, [token]);
  return (
    <div className="overflow-hidden rounded-2xl border border-line">
      <div className="grid h-24 grid-cols-2">
        <div style={{ background: hex.light }} />
        <div style={{ background: hex.dark }} />
      </div>
      <div className="p-4">
        <p className="font-medium">{token}</p>
        <p className="text-sm text-muted">{use}</p>
        <p className="mt-2 flex justify-between font-mono text-xs text-muted">
          <span>{hex.light}</span>
          <span>{hex.dark}</span>
        </p>
      </div>
    </div>
  );
}

function FontSpecimens() {
  return (
    <div className="flex flex-col divide-y divide-line">
      {chosenFonts.map((font) => (
        <div key={font.role} className="grid gap-2 py-6 md:grid-cols-[200px_1fr]">
          <div>
            <p className="font-medium">{font.role}</p>
            <p className="text-sm text-muted">{font.name}</p>
          </div>
          <div>
            <p className={font.className}>{font.sample}</p>
            <p className="mt-2 text-sm text-muted">{font.note}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function DesignSystemPage() {
  return (
    <>
      <div className="mx-auto max-w-[1080px] px-4 pt-16 pb-32 md:px-6">
        <div className="py-20">
          <p className="font-mono text-xs tracking-widest text-muted uppercase">Design system v0.1</p>
          <h1 className="mt-4 max-w-[18ch] text-display font-semibold">
            Quiet, precise, and a little <em className="font-serif font-normal italic">personal</em>.
          </h1>
          <p className="mt-6 max-w-[60ch] text-body text-ink-2">
            Apple-style neutrals carry the page. One blue does every interactive job. A serif italic and a handwritten line add the personal touch, used sparingly so they stay special.
          </p>
        </div>

        <Section id="color" title="Color">
          <p className="mb-6 text-sm text-muted">Left half light, right half dark. Every text pair stays at 4.5:1 or more.</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {colors.map((color) => (
              <Swatch key={color.token} {...color} />
            ))}
          </div>
        </Section>

        <Section id="type" title="Type scale">
          <div className="flex flex-col divide-y divide-line">
            {typeScale.map((entry) => (
              <div key={entry.name} className="grid gap-2 py-6 md:grid-cols-[140px_1fr]">
                <div>
                  <p className="font-medium">{entry.name}</p>
                  <p className="text-xs text-muted">{entry.spec}</p>
                </div>
                <p className={entry.className}>{entry.sample}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="fonts" title="Fonts">
          <FontSpecimens />
        </Section>

        <Section id="shape" title="Shape and motion">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-[var(--radius-card)] bg-surface p-6">
              <p className="font-medium">Card radius 28px</p>
              <p className="text-sm text-muted">Sections and big cards</p>
            </div>
            <div className="rounded-2xl bg-surface p-6">
              <p className="font-medium">Inner radius 16px</p>
              <p className="text-sm text-muted">Tiles inside cards</p>
            </div>
            <div className="rounded-full bg-surface p-6 text-center">
              <p className="font-medium">Pill</p>
              <p className="text-sm text-muted">Buttons, chips</p>
            </div>
          </div>
          <ul className="mt-6 flex flex-col gap-2 text-ink-2">
            <li>Enter: rise 24px and fade, 600ms, ease-out, once per element.</li>
            <li>Hover: lift 3px, or the arrow moves 4px. Never both.</li>
            <li>Press: scale 0.98.</li>
            <li>Reduced motion: no movement, nothing stays hidden.</li>
          </ul>
        </Section>

        <Section id="components" title="Components">
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" className="h-12 rounded-full bg-ink px-6 font-medium text-bg transition active:scale-[0.98]">
              Primary
            </button>
            <button type="button" className="h-12 rounded-full border border-line px-6 font-medium transition hover:border-hover-line active:scale-[0.98]">
              Secondary
            </button>
            <a href="#components" className="inline-flex items-center gap-1 text-accent">
              Text link <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <span className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-bg">Chip on</span>
            <span className="rounded-full border border-line px-4 py-2 text-sm font-medium">Chip off</span>
          </div>
          <p className="mt-10 mb-4 text-sm text-muted">Each section uses its own pattern, so the page never repeats one card.</p>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="dark rounded-[var(--radius-card)] bg-surface p-6 text-ink">
              <p className="font-mono text-[11px] tracking-widest text-muted uppercase">Projects · feature</p>
              <p className="mt-2 text-xl font-semibold">Dark feature card for the lead project</p>
            </div>
            <div className="rounded-[var(--radius-card)] border border-line bg-surface p-6">
              <p className="font-mono text-[11px] tracking-widest text-muted uppercase">Projects · split</p>
              <p className="mt-2 text-xl font-semibold">Split card, the number side flips each row</p>
            </div>
            <div className="border-t border-ink pt-5">
              <p className="font-serif text-5xl italic">30+</p>
              <p className="mt-1 font-semibold">Experience · pull quote, no box</p>
            </div>
            <div className="rounded-2xl px-4 py-5 transition hover:bg-surface">
              <p className="font-mono text-sm text-muted">Oct 2026</p>
              <p className="font-semibold">Competitions · results board row</p>
            </div>
            <div className="border-t-2 border-ink pt-5">
              <p className="font-mono text-[11px] tracking-widest text-muted uppercase">Article</p>
              <p className="mt-2 text-xl font-semibold">Learning · editorial, text only</p>
            </div>
            <div className="-rotate-1 rounded-md bg-surface-2 p-6 shadow-[0_12px_30px_-18px_rgb(0_0_0/0.4)]">
              <p className="font-mono text-[11px] tracking-widest text-muted uppercase">Note</p>
              <p className="mt-2 font-hand text-2xl">Learning · sticky note</p>
            </div>
          </div>
        </Section>
      </div>
    </>
  );
}
