import { frame, text, rect, render } from "../lib/figcraft.mjs";
import { profile, projects, experience, skills } from "../content.mjs";

const c = { bg: "#FFFFFF", ink: "#111111", muted: "#595959", line: "#E5E5E5" };
const SANS = "Inter";
const SERIF = "Source Serif 4";

const t = (s, size, o = {}) =>
  text(s, { fontFamily: o.family ?? SANS, fontStyle: o.style ?? "Regular", fontSize: size, lineHeight: o.lh ?? "150%", fill: o.fill ?? c.ink, sizingH: o.hug ? "hug" : "fill", textAutoResize: o.hug ? "widthAndHeight" : "height", ...o.props });
const meta = (s, o = {}) => t(s, 14, { fill: c.muted, props: { features: { tnum: true } }, ...o });

const stack = (gap, kids, o = {}) => frame({ layout: "vertical", gap, sizingH: "fill", sizingV: "hug", fill: "none", ...o }, kids);
const row = (gap, kids, o = {}) => frame({ layout: "horizontal", gap, sizingH: "fill", sizingV: "hug", fill: "none", ...o }, kids);
const button = (s, kind) =>
  frame({ layout: "horizontal", padding: [13, 20, 13, 20], cornerRadius: 8, fill: kind === "solid" ? c.ink : c.bg, stroke: kind === "outline" ? c.line : "none", strokeWeight: 1, sizingH: "hug", sizingV: "hug" }, [
    t(s, 15, { style: "Medium", lh: "120%", fill: kind === "solid" ? "#FFFFFF" : c.ink, hug: true, props: kind === "link" ? { textDecoration: "underline" } : {} }),
  ]);

function cvRow(m, gutter, body) {
  if (m) return stack(6, [gutter && meta(gutter), body].filter(Boolean));
  return row(32, [frame({ width: 160, layout: "vertical", sizingV: "hug", fill: "none" }, [gutter ? meta(gutter, { props: { features: { tnum: true } } }) : null]), stack(0, [body])]);
}

const item = (title, metaLine, body, extra) =>
  stack(6, [t(title, 18, { style: "Semi Bold", lh: "135%" }), meta(metaLine), t(body, 16, { props: { paragraphSpacing: 0 } }), extra]);

const section = (m, name, rows) =>
  stack(0, [rect({ height: 1, sizingH: "fill", fill: c.line }), stack(m ? 28 : 36, [t(name, 16, { style: "Semi Bold" }), ...rows], { padding: [m ? 24 : 32, 0, 0, 0] })]);

function page(m) {
  const col = m ? 342 : 720;
  return frame({ width: m ? 390 : 1440, layout: "vertical", crossAlign: "center", padding: m ? [56, 24, 64, 24] : [128, 0, 128, 0], fill: c.bg, sizingV: "hug" }, [
    frame({ width: col, layout: "vertical", gap: m ? 56 : 72, sizingV: "hug", fill: "none" }, [
      stack(m ? 20 : 24, [
        t(profile.name, m ? 40 : 56, { family: SERIF, style: "Semibold", lh: "110%", props: { letterSpacing: "-2%" } }),
        t(profile.headline, m ? 18 : 20, { fill: c.muted, lh: "140%" }),
        meta(`${profile.study} · KMUTT SIT, Bangkok`),
        t(profile.summary, m ? 16 : 17, { props: { maxWidth: 600 } }),
        row(m ? 8 : 12, [button(profile.primary.label, "solid"), button("Download resume", "outline"), button("GitHub", "link"), button("LinkedIn", "link")], { wrap: true, crossGap: 8, crossAlign: "center" }),
      ]),
      section(m, "Selected projects", projects.map((p) => cvRow(m, p.kind, item(p.title, p.role, p.summary, meta(p.stack.join(" · ")))))),
      section(m, "Experience and activities", experience.map((e) => cvRow(m, e.period, item(e.title, e.org, e.detail)))),
      section(m, "Skills", skills.map((s) => cvRow(m, s.group, t(s.items.join(", "), 16)))),
      section(m, "Contact", [cvRow(m, "Email", stack(16, [t("Open to fullstack internships in 2027. Email is the fastest way to reach me.", m ? 18 : 20, { style: "Medium", lh: "140%" }), row(8, [button(profile.primary.label, "solid")])]))]),
    ]),
  ]);
}

const out = process.argv[2] ?? "ui-loop/round-1/refined";
render({ out, boards: [{ name: "desktop", tree: page(false) }, { name: "mobile", tree: page(true) }] });
console.log("rendered", out);
