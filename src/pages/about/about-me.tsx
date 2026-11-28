import { ArrowUpRight, Award, Check, Copy, Gamepad2, Goal, Move, TrendingUp, type LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import type { Portfolio } from "../../content/index.ts";
import { formatMonth } from "../../shell/index.ts";

interface DragPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
  className: string;
  rotate: number;
}

const photos: DragPhoto[] = [
  { src: "/about/me.webp", alt: "Borworn taking a mirror selfie", width: 640, height: 480, className: "left-[27vw] top-[6%] w-[46vw] sm:left-[calc(50%-150px)] sm:w-[300px] md:left-[calc(50%-170px)] md:w-[340px]", rotate: -2 },
  { src: "/about/fireworks.webp", alt: "Fireworks over the city at night", width: 722, height: 900, className: "left-[3%] top-[4%] w-[30vw] sm:w-[200px] md:w-[230px]", rotate: -8 },
  { src: "/about/city.webp", alt: "Apartment towers and trees in Bangkok", width: 722, height: 900, className: "right-[3%] top-[8%] w-[30vw] sm:w-[200px] md:w-[230px]", rotate: 6 },
  { src: "/about/bar.webp", alt: "A quiet bar counter with warm lights", width: 678, height: 900, className: "left-[8%] bottom-[3%] hidden sm:block sm:w-[190px] md:w-[220px]", rotate: 5 },
  { src: "/about/dinner.webp", alt: "A busy restaurant with skylights", width: 675, height: 900, className: "right-[4%] bottom-[4%] w-[30vw] sm:w-[190px] md:w-[220px]", rotate: -6 },
  { src: "/about/restaurant.webp", alt: "A dim restaurant with paper lamps", width: 507, height: 900, className: "right-[20%] bottom-[-10%] hidden lg:block lg:w-[160px]", rotate: 8 },
];

function DragHero() {
  const area = useRef<HTMLDivElement>(null);
  return (
    <div ref={area} className="relative left-1/2 h-[640px] w-screen -translate-x-1/2 overflow-hidden md:h-[760px]">
      {photos.map((photo, index) => (
        <motion.img
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          draggable={false}
          drag
          dragConstraints={area}
          dragElastic={0.15}
          whileDrag={{ scale: 1.05, rotate: 0, zIndex: 20 }}
          initial={{ opacity: 0, y: 30, rotate: 0 }}
          animate={{ opacity: 1, y: 0, rotate: photo.rotate }}
          transition={{ delay: 0.1 + 0.08 * index, type: "spring", stiffness: 160, damping: 18 }}
          className={`absolute z-10 h-auto cursor-grab rounded-[22px] object-cover shadow-[0_24px_50px_-20px_rgb(0_0_0/0.45)] active:cursor-grabbing ${photo.className}`}
        />
      ))}
      <div className="pointer-events-none absolute inset-x-0 top-[47%] px-6 text-center">
        <p className="flex items-center justify-center gap-1.5 font-mono text-[11px] tracking-widest text-muted uppercase">
          <Move className="size-3.5" aria-hidden="true" /> Drag to move
        </p>
        <p className="mx-auto mt-4 max-w-[16ch] rounded-2xl text-[clamp(1.6rem,3.6vw,2.5rem)] leading-[1.15] font-semibold tracking-[-0.025em]">
          Fullstack developer. Startup co-founder. Teaching assistant.
        </p>
      </div>
    </div>
  );
}

const principles: [string, string][][] = [
  [
    ["Define the ", "ideal customer profile"],
    [" clearly. The sharper the target, the ", "better every decision."],
  ],
  [["Think it through ", "logically."]],
];

function Principle({ parts }: { parts: [string, string][] }) {
  return (
    <p className="text-[clamp(1.4rem,3vw,2.1rem)] leading-tight font-semibold tracking-[-0.022em]">
      {parts.map(([quiet, loud]) => (
        <span key={loud}>
          <span className="text-muted/60">{quiet}</span>
          <motion.span initial={{ color: "var(--color-muted)" }} whileInView={{ color: "var(--color-ink)" }} viewport={{ once: true, margin: "0px 0px -20% 0px" }} transition={{ duration: 0.8 }}>
            {loud}
          </motion.span>
        </span>
      ))}
    </p>
  );
}

const interests: { icon: LucideIcon; label: string }[] = [
  { icon: TrendingUp, label: "Investing" },
  { icon: Goal, label: "Football" },
  { icon: Gamepad2, label: "Games" },
];

function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        void navigator.clipboard.writeText(email).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        });
      }}
      className="inline-flex h-12 max-w-full items-center gap-2 rounded-full bg-bg px-6 text-[15px] font-medium text-ink transition hover:opacity-90 active:scale-[0.98]"
    >
      {copied ? <Check className="size-4 shrink-0" aria-hidden="true" /> : <Copy className="size-4 shrink-0" aria-hidden="true" />}
      <span className="truncate">{copied ? "Copied" : email}</span>
    </button>
  );
}

export function AboutMe({ portfolio }: { portfolio: Portfolio }) {
  const { profile, skills, certifications, contacts } = portfolio;

  return (
    <section aria-labelledby="about-heading" className="mx-auto max-w-[1080px] px-4 pt-28 pb-24 md:px-6">
      <h1 id="about-heading" className="text-display font-semibold">About me</h1>

      <DragHero />

      <div className="mt-24 grid gap-12 md:grid-cols-[200px_1fr]">
        <p className="font-mono text-xs tracking-widest text-muted uppercase">Who I am</p>
        <div className="flex flex-col gap-12">
          <div>
            <h3 className="text-title font-semibold">A passion-driven mind, in investing and in designing great UI.</h3>
            <p className="mt-4 max-w-[62ch] text-body text-ink-2">
              At Khonnai I gathered requirements on-site with our pilot shop, designed the UI, built the React and TypeScript frontend, and fixed all 7 issues from the pilot usability test.
            </p>
          </div>
          <div>
            <h3 className="text-title font-semibold">Someone who keeps asking why, and always seeks growth.</h3>
            <p className="mt-4 max-w-[62ch] text-body text-ink-2">
              As a TA for SIT Starter Pack batches 31 and 32, I taught Python basics and Git and GitHub workflows, ran Design Thinking sessions, and mentored 30+ first-year students one-on-one.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-24 grid gap-12 md:grid-cols-[200px_1fr]">
        <p className="font-mono text-xs tracking-widest text-muted uppercase">How I work</p>
        <div className="flex flex-col gap-6">
          {principles.map((parts) => (
            <Principle key={parts.map(([, loud]) => loud).join()} parts={parts} />
          ))}
        </div>
      </div>

      <div className="mt-24 grid gap-12 md:grid-cols-[200px_1fr]">
        <p className="font-mono text-xs tracking-widest text-muted uppercase">Outside of code</p>
        <ul className="grid grid-cols-3 gap-3">
          {interests.map(({ icon: Icon, label }, index) => (
            <motion.li
              key={label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4, rotate: index % 2 ? 2 : -2 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 * index }}
              className="flex aspect-square flex-col justify-between rounded-[var(--radius-card)] bg-surface p-5 md:p-7"
            >
              <Icon className="size-7 text-muted md:size-9" aria-hidden="true" />
              <span className="font-hand text-2xl md:text-4xl">{label}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      <div className="mt-24 grid gap-12 md:grid-cols-[200px_1fr]">
        <p className="font-mono text-xs tracking-widest text-muted uppercase">Toolbox</p>
        <dl className="divide-y divide-line border-y border-line">
          {skills.map((group) => (
            <div key={group.name} className="grid gap-2 py-5 sm:grid-cols-[180px_1fr]">
              <dt className="text-sm font-medium text-muted">{group.name}</dt>
              <dd className="flex flex-wrap gap-x-1 gap-y-1 text-lg">
                {group.items.map((tech, index) => (
                  <span key={tech}>
                    <span className="transition-colors hover:text-accent">{tech}</span>
                    {index < group.items.length - 1 && <span className="text-line"> · </span>}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-24 grid gap-12 md:grid-cols-[200px_1fr]">
        <p className="font-mono text-xs tracking-widest text-muted uppercase">Certificates</p>
        <ul className="grid gap-3 sm:grid-cols-3">
          {certifications.map((certification) => (
            <li key={certification.slug}>
              <a href={certification.href} className="group flex h-full overflow-hidden rounded-2xl border border-line transition hover:-translate-y-1 hover:shadow-lg">
                <span className="grid w-12 place-items-center border-r border-dashed border-line bg-surface">
                  <Award className="size-5 text-muted transition group-hover:text-accent" aria-hidden="true" />
                </span>
                <span className="flex-1 p-4">
                  <span className="block font-medium">{certification.title}</span>
                  <span className="mt-1 block text-sm text-muted">
                    {certification.issuer} · {formatMonth(certification.date)}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div id="contact" className="mt-24 scroll-mt-24 rounded-[var(--radius-card)] bg-ink p-8 text-bg md:p-14">
        <p className="flex items-center gap-2 text-sm opacity-70">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2.5 rounded-full bg-success" />
          </span>
          Open to work
        </p>
        <p className="mt-4 max-w-[22ch] text-display font-semibold">
          Looking for a fullstack or backend <em className="font-serif font-normal italic">internship</em> in 2027.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <CopyEmail email={profile.email} />
          {[...contacts, { label: "Resume", href: profile.resumeHref }].map((contact) => (
            <a key={contact.href} href={contact.href} className="inline-flex h-12 items-center gap-1 rounded-full border border-bg/25 px-5 text-[15px] transition hover:bg-bg/10">
              {contact.label}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
