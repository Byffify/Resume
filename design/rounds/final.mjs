import { frame, text, rect, render } from "../lib/figcraft.mjs";
import { profile, projects, experience, skills } from "../content.mjs";

const c = { bg: "#FFFFFF", ink: "#111111", ink2: "#333333", muted: "#595959", line: "#E5E5E5" };
const SANS = "Inter";
const SERIF = "Source Serif 4";
const MONO = "Consolas";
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
const navLink = (s) => frame({ layout: "horizontal", padding: [12, 0, 12, 0], sizingH: "hug", sizingV: "hug", fill: "none" }, [t(s, 14, { hug: true, lh: "120%", fill: c.muted })]);
const link = (s, size = 15) => frame({ layout: "horizontal", padding: [12, 0, 12, 0], sizingH: "hug", sizingV: "hug", fill: "none" }, [t(s, size, { hug: true, lh: "120%", props: { textDecoration: "underline", textDecorationOffset: 3 } })]);

function cvRow(m, gutter, body, baseline = 3) {
  if (m) return stack(4, [gutter, body].filter(Boolean));
  return row(32, [frame({ width: GUTTER, layout: "vertical", sizingV: "hug", fill: "none", padding: [baseline, 0, 0, 0] }, [gutter]), stack(0, [body])]);
}
const linkRow = (links) => (links?.length ? row(20, links.map((l) => link(`${l.label} ↗`, 14))) : null);
const stackLine = (items) => t(items.join(" / "), 14, { family: MONO, fill: c.muted, lh: "160%" });

const item = (title, metaLine, body, extra) => stack(6, [t(title, 18, { style: "Semi Bold", lh: "135%" }), t(metaLine, 14, { style: "Medium", fill: c.ink2 }), t(body, 16), extra]);

const section = (m, name, rows, gap) =>
  stack(0, [rect({ height: 1, sizingH: "fill", fill: c.line }), stack(m ? 20 : 24, [t(name, m ? 24 : 28, { family: SERIF, lh: "120%" }), stack(gap ?? (m ? 32 : 40), rows)], { padding: [m ? 40 : 48, 0, 0, 0] })]);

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
  frame({ layout: "horizontal", sizingH: "fill", sizingV: "hug", fill: c.bg, mainAlign: "spaceBetween", crossAlign: "center", padding: m ? [4, 24, 4, 24] : [12, 0, 12, 0] }, [
    t(m ? "Borworn K." : profile.name, m ? 15 : 16, { family: SERIF, style: "Semibold", hug: true }),
    row(m ? 14 : 28, (m ? ["Projects", "Skills", "Contact"] : ["Projects", "Experience", "Skills", "Contact"]).map(navLink), { sizingH: "hug" }),
  ]);

const gutterYears = { "July 2025 and July 2026": "Jul 2025, Jul 2026", "August 2026": "Aug 2026" };

function page(m) {
  const col = m ? 342 : 720;
  const wrap = (kids, o = {}) => frame({ width: col, layout: "vertical", sizingV: "hug", fill: "none", ...o }, kids);
  return frame({ width: m ? 390 : 1440, layout: "vertical", crossAlign: "center", fill: c.bg, sizingV: "hug" }, [
    m ? nav(true) : frame({ layout: "vertical", sizingH: "fill", sizingV: "hug", crossAlign: "center", fill: c.bg }, [wrap([nav(false)])]),
    rect({ height: 1, sizingH: "fill", fill: c.line }),
    wrap([
      stack(m ? 20 : 24, [
        t(profile.name, m ? 44 : 68, { family: SERIF, style: "Semibold", lh: "105%", props: { letterSpacing: "-2.5%" } }),
        t(profile.headline, m ? 18 : 21, { fill: c.muted, lh: "140%" }),
        meta("B.Sc. Information Technology, since August 2024 · Bangkok"),
        t(profile.summary, m ? 16 : 17, { props: { maxWidth: 600 } }),
        row(m ? 12 : 12, [button(profile.primary.label, true), button("Download resume", false), ...(m ? [] : [frame({ width: 8, height: 1, fill: "none" }, []), link("GitHub"), link("LinkedIn")])], { wrap: true, crossGap: 8, crossAlign: "center" }),
        m ? row(24, [link("GitHub"), link("LinkedIn")]) : null,
      ]),
    ], { padding: m ? [48, 0, 40, 0] : [112, 0, 48, 0] }),
    wrap([
      section(m, "Selected projects", projects.map((p) => (m ? item(p.title, `${p.role} · ${p.kind}`, p.summary, stack(0, [stackLine(p.stack), linkRow(p.links)])) : cvRow(m, meta(p.kind), item(p.title, p.role, p.summary, stack(0, [stackLine(p.stack), linkRow(p.links)])))))),
      section(m, "Experience and activities", experience.map((e) => (m ? item(e.title, `${e.org} · ${e.period}`, e.detail) : cvRow(m, years(gutterYears[e.period] ?? e.period), item(e.title, e.org, e.detail))))),
      section(m, "Skills", skills.map((s) => cvRow(m, meta(s.group), t(s.items.join(", "), 16), 2)), m ? 16 : 16),
      section(m, "Contact", [
        ...[["Email", profile.email], ["GitHub", "github.com/Byffify"], ["LinkedIn", "linkedin.com/in/borworn-kultumyotin"], ["Resume", "Download resume"]].map(([k, v]) => cvRow(m, meta(k), m ? frame({ layout: "horizontal", sizingH: "hug", sizingV: "hug", fill: "none", padding: [0, 0, 8, 0] }, [link(v, 16)]) : link(v, 16), 12)),
      ], m ? 12 : 4),
      stack(24, [rect({ height: 1, sizingH: "fill", fill: c.line }), meta("Last updated November 2026")]),
    ], { gap: m ? 40 : 48, padding: [0, 0, m ? 40 : 56, 0] }),
  ]);
}

const out = process.argv[2] ?? "ui-loop/final";
render({ out, boards: [{ name: "desktop", tree: page(false) }, { name: "mobile", tree: page(true) }] });
console.log("rendered", out);
