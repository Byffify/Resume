import { frame, text, rect, render } from "../lib/figcraft.mjs";
import { profile, projects, experience, skills } from "../content.mjs";

const c = { bg: "#FFFFFF", ink: "#111111", muted: "#6B6B6B", line: "#E5E5E5", surface: "#F5F5F5" };
const F = "Inter";

const t = (s, size, o = {}) =>
  text(s, { fontFamily: F, fontStyle: o.style ?? "Regular", fontSize: size, lineHeight: o.lh ?? "150%", fill: o.fill ?? c.ink, sizingH: "fill", textAutoResize: "height", ...o.props });

const stack = (gap, kids, o = {}) => frame({ layout: "vertical", gap, sizingH: "fill", sizingV: "hug", fill: "none", ...o }, kids);
const row = (gap, kids, o = {}) => frame({ layout: "horizontal", gap, sizingH: "fill", sizingV: "hug", fill: "none", crossAlign: "center", ...o }, kids);
const hr = () => rect({ height: 1, sizingH: "fill", fill: c.line });
const chip = (s) => frame({ layout: "horizontal", padding: [4, 10, 4, 10], cornerRadius: 999, fill: c.surface, sizingH: "hug", sizingV: "hug" }, [text(s, { fontFamily: F, fontSize: 13, fill: c.muted })]);
const chips = (items) => frame({ layout: "horizontal", wrap: true, gap: 6, crossGap: 6, sizingH: "fill", sizingV: "hug", fill: "none" }, items.map(chip));
const button = (s, solid) =>
  frame({ layout: "horizontal", padding: [12, 18, 12, 18], cornerRadius: 8, fill: solid ? c.ink : c.bg, stroke: solid ? "none" : c.line, strokeWeight: 1, sizingH: "hug", sizingV: "hug" }, [
    text(s, { fontFamily: F, fontStyle: "Medium", fontSize: 15, fill: solid ? "#FFFFFF" : c.ink }),
  ]);

const section = (label, body, m) => stack(m ? 20 : 28, [t(label, 14, { style: "Medium", fill: c.muted }), body]);

function page(m) {
  const col = m ? 342 : 680;
  return frame({ width: m ? 390 : 1440, layout: "vertical", crossAlign: "center", padding: m ? [56, 24, 56, 24] : [120, 0, 120, 0], fill: c.bg, sizingV: "hug" }, [
    frame({ width: col, layout: "vertical", gap: m ? 48 : 64, sizingV: "hug", fill: "none" }, [
      stack(m ? 20 : 24, [
        t(profile.name, m ? 32 : 44, { style: "Semi Bold", lh: "115%", props: { letterSpacing: "-2%" } }),
        t(profile.headline, m ? 18 : 20, { fill: c.muted, lh: "140%" }),
        t(profile.summary, m ? 16 : 17),
        row(10, [button(profile.primary.label, true), button("Download resume", false)], { wrap: true, crossGap: 10 }),
        row(20, profile.links.slice(0, 2).map((l) => text(l.label, { fontFamily: F, fontSize: 15, fill: c.ink, textDecoration: "underline" }))),
      ]),
      hr(),
      section(
        "Selected projects",
        stack(m ? 32 : 40, projects.map((p) =>
          stack(10, [
            row(12, [t(p.title, m ? 18 : 20, { style: "Semi Bold", lh: "130%" }), text(p.kind, { fontFamily: F, fontSize: 14, fill: c.muted })], { mainAlign: "spaceBetween", crossAlign: "baseline" }),
            t(p.role, 15, { fill: c.muted }),
            t(p.summary, 16),
            chips(p.stack),
          ]),
        )),
        m,
      ),
      hr(),
      section(
        "Experience and activities",
        stack(28, experience.map((e) =>
          stack(6, [
            t(e.title, 17, { style: "Semi Bold" }),
            t(`${e.org} · ${e.period}`, 15, { fill: c.muted }),
            t(e.detail, 16),
          ]),
        )),
        m,
      ),
      hr(),
      section(
        "Skills",
        stack(16, skills.map((s) => (m ? stack(8, [t(s.group, 15, { style: "Medium" }), chips(s.items)]) : row(24, [frame({ width: 140, sizingV: "hug", fill: "none", layout: "vertical" }, [text(s.group, { fontFamily: F, fontStyle: "Medium", fontSize: 15, fill: c.ink })]), chips(s.items)], { crossAlign: "min" })))),
        m,
      ),
      hr(),
      section("Education", stack(6, [t(profile.study, 17, { style: "Semi Bold" }), t(profile.school, 15, { fill: c.muted })]), m),
      hr(),
      stack(16, [t("Contact", 14, { style: "Medium", fill: c.muted }), t("Open to fullstack internships in 2027. Email is the fastest way to reach me.", m ? 18 : 22, { style: "Medium", lh: "140%" }), row(10, [button(profile.primary.label, true)])]),
    ]),
  ]);
}

const out = process.argv[2] ?? "ui-loop/round-1";
render({ out, boards: [{ name: "desktop", tree: page(false) }, { name: "mobile", tree: page(true) }] });
console.log("rendered", out);
