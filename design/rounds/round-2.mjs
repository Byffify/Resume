import { frame, text, rect, render } from "../lib/figcraft.mjs";
import { profile, projects, experience, skills } from "../content.mjs";

const c = { bg: "#FFFFFF", ink: "#111111", muted: "#595959", line: "#E5E5E5", rail: "#D4D4D4" };
const SANS = "Inter";
const SERIF = "Source Serif 4";
const GUTTER = 160;

const t = (s, size, o = {}) =>
  text(s, { fontFamily: o.family ?? SANS, fontStyle: o.style ?? "Regular", fontSize: size, lineHeight: o.lh ?? "150%", fill: o.fill ?? c.ink, sizingH: o.hug ? "hug" : "fill", textAutoResize: o.hug ? "widthAndHeight" : "height", ...o.props });
const meta = (s, o = {}) => t(s, 14, { fill: c.muted, ...o });
const years = (s) => meta(s, { props: { features: { tnum: true } } });

const stack = (gap, kids, o = {}) => frame({ layout: "vertical", gap, sizingH: "fill", sizingV: "hug", fill: "none", ...o }, kids);
const row = (gap, kids, o = {}) => frame({ layout: "horizontal", gap, sizingH: "fill", sizingV: "hug", fill: "none", ...o }, kids);
const button = (s, solid) =>
  frame({ layout: "horizontal", padding: [13, 20, 13, 20], cornerRadius: 8, fill: solid ? c.ink : c.bg, stroke: solid ? "none" : c.line, strokeWeight: 1, sizingH: "hug", sizingV: "hug" }, [
    t(s, 15, { style: "Medium", lh: "120%", fill: solid ? "#FFFFFF" : c.ink, hug: true }),
  ]);
const link = (s, size = 15) => frame({ layout: "horizontal", padding: [12, 0, 12, 0], sizingH: "hug", sizingV: "hug", fill: "none" }, [t(s, size, { hug: true, lh: "120%", props: { textDecoration: "underline", textDecorationOffset: 3 } })]);

function cvRow(m, gutter, body) {
  if (m) return stack(6, [gutter, body].filter(Boolean));
  return row(32, [frame({ width: GUTTER, layout: "vertical", sizingV: "hug", fill: "none" }, [gutter]), stack(0, [body])]);
}

const item = (title, metaLine, body, extra) => stack(6, [t(title, 18, { style: "Semi Bold", lh: "135%" }), meta(metaLine), t(body, 16), extra]);

const section = (m, name, rows, gap) =>
  stack(0, [rect({ height: 1, sizingH: "fill", fill: c.line }), stack(gap ?? (m ? 28 : 36), [t(name, 16, { style: "Semi Bold" }), ...rows], { padding: [m ? 24 : 32, 0, 0, 0] })]);

function timeline(m, entries) {
  if (m) return entries.map((e) => cvRow(m, years(e.years), item(e.title, `${e.org} · ${e.period}`, e.detail)));
  const dot = (first) => frame({ width: 9, height: 9, cornerRadius: 9, fill: first ? c.ink : c.bg, stroke: c.ink, strokeWeight: 1.5, sizingH: "fixed", sizingV: "fixed" }, []);
  return entries.map((e, i) =>
    row(32, [
      row(14, [
        frame({ width: 9, layout: "vertical", crossAlign: "center", gap: 0, sizingV: "hug", sizingH: "fixed", fill: "none", padding: [6, 0, 0, 0] }, [
          dot(i === 0),
          i < entries.length - 1 ? rect({ width: 1, height: e.railHeight ?? 172, fill: c.rail }) : null,
        ]),
        years(e.years),
      ], { width: GUTTER, sizingH: "fixed", sizingV: "hug", crossAlign: "min" }),
      stack(0, [item(e.title, `${e.org} · ${e.period}`, e.detail)], { padding: [0, 0, i < entries.length - 1 ? 36 : 0, 0] }),
    ]),
  );
}

const nav = (m) =>
  frame({ layout: "horizontal", sizingH: "fill", sizingV: "hug", fill: c.bg, mainAlign: "spaceBetween", crossAlign: "center", padding: m ? [8, 24, 8, 24] : [12, 0, 12, 0] }, [
    t(profile.name, 16, { family: SERIF, style: "Semibold", hug: true }),
    m ? link("Contact", 15) : row(28, ["Projects", "Experience", "Skills", "Contact"].map((s) => link(s, 14)), { sizingH: "hug" }),
  ]);

const gutterYears = { "July 2025 and July 2026": "2025, 2026", "2026": "2026" };

function page(m) {
  const col = m ? 342 : 720;
  const wrap = (kids, o = {}) => frame({ width: col, layout: "vertical", sizingV: "hug", fill: "none", ...o }, kids);
  return frame({ width: m ? 390 : 1440, layout: "vertical", crossAlign: "center", fill: c.bg, sizingV: "hug" }, [
    m ? nav(true) : frame({ layout: "vertical", sizingH: "fill", sizingV: "hug", crossAlign: "center", fill: c.bg }, [wrap([nav(false)])]),
    rect({ height: 1, sizingH: "fill", fill: c.line }),
    wrap([
      stack(m ? 20 : 24, [
        meta("Open to fullstack internships in 2027", { props: { features: { tnum: true } } }),
        t(profile.name, m ? 44 : 68, { family: SERIF, style: "Semibold", lh: "105%", props: { letterSpacing: "-2.5%" } }),
        t(profile.headline, m ? 18 : 21, { fill: c.muted, lh: "140%" }),
        meta(`${profile.study} · KMUTT SIT, Bangkok`),
        t(profile.summary, m ? 16 : 17, { props: { maxWidth: 600 } }),
        row(12, [button(profile.primary.label, true), button("Download resume", false)], { wrap: true, crossGap: 8 }),
        row(24, [link("GitHub"), link("LinkedIn")]),
      ]),
    ], { padding: m ? [48, 0, 56, 0] : [112, 0, 96, 0] }),
    wrap([
      section(m, "Selected projects", projects.map((p) => cvRow(m, meta(p.kind), item(p.title, p.role, p.summary, meta(p.stack.join(" · ")))))),
      section(m, "Experience and activities", timeline(m, experience.map((e) => ({ ...e, years: gutterYears[e.period] ?? e.period }))), m ? 28 : 28),
      section(m, "Skills", skills.map((s) => cvRow(m, meta(s.group), t(s.items.join(", "), 16))), m ? 20 : 20),
      section(m, "Contact", [cvRow(m, meta("Email"), stack(16, [t("Email is the fastest way to reach me.", m ? 18 : 20, { style: "Medium", lh: "140%" }), row(8, [button(profile.primary.label, true)])]))]),
      stack(24, [rect({ height: 1, sizingH: "fill", fill: c.line }), m ? stack(4, [meta("Last updated November 2026"), meta("Borworn Kultumyotin")]) : row(16, [meta("Last updated November 2026", { hug: true }), meta("Borworn Kultumyotin", { hug: true })], { mainAlign: "spaceBetween" })]),
    ], { gap: m ? 56 : 72, padding: [0, 0, m ? 40 : 56, 0] }),
  ]);
}

const out = process.argv[2] ?? "ui-loop/round-2";
render({ out, boards: [{ name: "desktop", tree: page(false) }, { name: "mobile", tree: page(true) }] });
console.log("rendered", out);
