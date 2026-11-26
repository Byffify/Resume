import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import type { Plugin } from "vite";

const MODULE_ID = "virtual:portfolio";
const RESOLVED_ID = `\0${MODULE_ID}`;

const QUERIES = {
  profile: `
    SELECT json_object(
      'name', name, 'headline', headline, 'summary', summary, 'study', study,
      'location', location, 'email', email, 'resumeHref', resume_href, 'updatedLabel', updated_label,
      'links', json((
        SELECT json_group_array(json_object('label', label, 'href', href) ORDER BY sort)
        FROM link WHERE scope = 'profile'
      ))
    ) FROM profile`,
  projects: `
    SELECT json_group_array(json_object(
      'slug', p.slug, 'title', p.title, 'kind', p.kind, 'role', p.role, 'summary', p.summary,
      'stack', json((
        SELECT json_group_array(tech_name ORDER BY sort) FROM project_tech WHERE project_slug = p.slug
      )),
      'links', json((
        SELECT json_group_array(json_object('label', label, 'href', href) ORDER BY sort)
        FROM project_link WHERE project_slug = p.slug
      ))
    ) ORDER BY p.sort) FROM project p`,
  experience: `
    SELECT json_group_array(json_object(
      'title', title, 'org', org, 'period', period, 'periodShort', period_short, 'detail', detail
    ) ORDER BY sort) FROM experience`,
  skills: `
    SELECT json_group_array(json_object(
      'name', g.name,
      'items', json((
        SELECT json_group_array(tech_name ORDER BY sort) FROM skill WHERE group_name = g.name
      ))
    ) ORDER BY g.sort) FROM skill_group g`,
  contacts: `
    SELECT json_group_array(json_object('label', label, 'href', href) ORDER BY sort)
    FROM link WHERE scope = 'contact'`,
} as const;

function readPortfolio(sqlPath: string): Record<keyof typeof QUERIES, unknown> {
  const db = new DatabaseSync(":memory:");
  try {
    db.exec(readFileSync(sqlPath, "utf8"));
    const run = (sql: string): unknown => {
      const row = db.prepare(sql).get();
      const value = row === undefined ? undefined : Object.values(row)[0];
      if (typeof value !== "string") throw new Error(`Query returned no JSON: ${sql}`);
      return JSON.parse(value);
    };
    return {
      profile: run(QUERIES.profile),
      projects: run(QUERIES.projects),
      experience: run(QUERIES.experience),
      skills: run(QUERIES.skills),
      contacts: run(QUERIES.contacts),
    };
  } finally {
    db.close();
  }
}

export function sqliteContent(sqlPath: string): Plugin {
  return {
    name: "sqlite-content",
    resolveId(id) {
      return id === MODULE_ID ? RESOLVED_ID : undefined;
    },
    load(id) {
      if (id !== RESOLVED_ID) return undefined;
      this.addWatchFile(sqlPath);
      return `export default ${JSON.stringify(readPortfolio(sqlPath))};`;
    },
  };
}
