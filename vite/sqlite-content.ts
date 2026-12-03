import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import type { Plugin } from "vite";

const MODULE_ID = "virtual:portfolio";
const RESOLVED_ID = `\0${MODULE_ID}`;

function queries(includeDrafts: boolean) {
  const visible = includeDrafts ? "1 = 1" : "status = 'published'";
  return {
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
        )),
        'stat', json((SELECT json_object('value', value, 'label', label) FROM project_stat WHERE project_slug = p.slug)),
        'flow', json((SELECT json_group_array(step ORDER BY sort) FROM project_flow_step WHERE project_slug = p.slug))
      ) ORDER BY p.sort) FROM project p`,
    experience: `
      SELECT json_group_array(json_object(
        'title', title, 'org', org, 'period', period, 'periodShort', period_short, 'detail', detail,
        'stat', CASE WHEN stat_value IS NULL THEN NULL ELSE json_object('value', stat_value, 'label', stat_label) END
      ) ORDER BY sort) FROM experience`,
    skills: `
      SELECT json_group_array(json_object(
        'name', g.name,
        'items', json((
          SELECT json_group_array(tech_name ORDER BY sort) FROM skill WHERE group_name = g.name
        ))
      ) ORDER BY g.sort) FROM skill_group g`,
    events: `
      SELECT json_group_array(json_object(
        'slug', e.slug, 'date', e.date, 'title', e.title, 'kind', e.kind, 'track', e.track, 'role', e.role, 'detail', e.detail,
        'links', json((
          SELECT json_group_array(json_object('label', label, 'href', href) ORDER BY sort)
          FROM event_link WHERE event_slug = e.slug
        )),
        'photos', json((
          SELECT json_group_array(json_object('src', src, 'alt', alt) ORDER BY sort)
          FROM event_photo WHERE event_slug = e.slug
        )),
        'takeaways', json((
          SELECT json_group_array(text ORDER BY sort) FROM event_takeaway WHERE event_slug = e.slug
        )),
        'credit', json((
          SELECT json_object('name', name, 'href', href) FROM event_credit WHERE event_slug = e.slug
        ))
      ) ORDER BY e.sort) FROM event e`,
    certifications: `
      SELECT json_group_array(json_object(
        'slug', slug, 'title', title, 'issuer', issuer, 'date', date, 'credentialId', credential_id, 'href', href
      ) ORDER BY sort) FROM certification`,
    posts: `
      SELECT json_group_array(json_object(
        'slug', slug, 'date', date, 'title', title, 'excerpt', excerpt, 'href', href, 'status', status, 'body', body
      ) ORDER BY date DESC, slug) FROM post WHERE ${visible}`,
    notes: `
      SELECT json_group_array(json_object(
        'slug', n.slug, 'date', n.date, 'title', n.title, 'body', n.body, 'status', n.status,
        'tags', json((
          SELECT json_group_array(tag ORDER BY sort) FROM note_tag WHERE note_slug = n.slug
        ))
      ) ORDER BY n.date DESC, n.slug) FROM note n WHERE ${visible}`,
    contacts: `
      SELECT json_group_array(json_object('label', label, 'href', href) ORDER BY sort)
      FROM link WHERE scope = 'contact'`,
  } as const;
}

type Queries = ReturnType<typeof queries>;

function readPortfolio(sqlPath: string, includeDrafts: boolean): Record<keyof Queries, unknown> {
  const db = new DatabaseSync(":memory:");
  try {
    db.exec(readFileSync(sqlPath, "utf8"));
    const run = (sql: string): unknown => {
      const row = db.prepare(sql).get();
      const value = row === undefined ? undefined : Object.values(row)[0];
      if (typeof value !== "string") throw new Error(`Query returned no JSON: ${sql}`);
      return JSON.parse(value);
    };
    const sql = queries(includeDrafts);
    return Object.fromEntries(Object.entries(sql).map(([key, query]) => [key, run(query)])) as Record<keyof Queries, unknown>;
  } finally {
    db.close();
  }
}

export function sqliteContent(sqlPath: string): Plugin {
  let includeDrafts = false;
  return {
    name: "sqlite-content",
    configResolved(config) {
      includeDrafts = config.command === "serve";
    },
    resolveId(id) {
      return id === MODULE_ID ? RESOLVED_ID : undefined;
    },
    load(id) {
      if (id !== RESOLVED_ID) return undefined;
      this.addWatchFile(sqlPath);
      return `export default ${JSON.stringify(readPortfolio(sqlPath, includeDrafts))};`;
    },
  };
}
