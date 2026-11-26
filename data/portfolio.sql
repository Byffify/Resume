PRAGMA foreign_keys = ON;

CREATE TABLE profile (
  name TEXT NOT NULL,
  headline TEXT NOT NULL,
  summary TEXT NOT NULL,
  study TEXT NOT NULL,
  location TEXT NOT NULL,
  email TEXT NOT NULL,
  resume_href TEXT NOT NULL,
  updated_label TEXT NOT NULL
);

CREATE TABLE link (
  id INTEGER PRIMARY KEY,
  scope TEXT NOT NULL CHECK (scope IN ('profile', 'contact')),
  label TEXT NOT NULL,
  href TEXT NOT NULL,
  sort INTEGER NOT NULL
);

CREATE TABLE project (
  slug TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  kind TEXT NOT NULL,
  role TEXT NOT NULL,
  summary TEXT NOT NULL,
  sort INTEGER NOT NULL
);

CREATE TABLE project_link (
  project_slug TEXT NOT NULL REFERENCES project (slug),
  label TEXT NOT NULL CHECK (label IN ('Live', 'Code')),
  href TEXT NOT NULL,
  sort INTEGER NOT NULL
);

CREATE TABLE tech (
  name TEXT PRIMARY KEY
);

CREATE TABLE project_tech (
  project_slug TEXT NOT NULL REFERENCES project (slug),
  tech_name TEXT NOT NULL REFERENCES tech (name),
  sort INTEGER NOT NULL,
  PRIMARY KEY (project_slug, tech_name)
);

CREATE TABLE skill_group (
  name TEXT PRIMARY KEY,
  sort INTEGER NOT NULL
);

CREATE TABLE skill (
  group_name TEXT NOT NULL REFERENCES skill_group (name),
  tech_name TEXT NOT NULL REFERENCES tech (name),
  sort INTEGER NOT NULL,
  PRIMARY KEY (group_name, tech_name)
);

CREATE TABLE experience (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  org TEXT NOT NULL,
  period TEXT NOT NULL,
  period_short TEXT NOT NULL,
  detail TEXT NOT NULL,
  sort INTEGER NOT NULL
);

CREATE TABLE event (
  slug TEXT PRIMARY KEY,
  date TEXT NOT NULL CHECK (date GLOB '[0-9][0-9][0-9][0-9]-[0-1][0-9]'),
  title TEXT NOT NULL,
  kind TEXT NOT NULL CHECK (kind IN ('Competition', 'Seminar', 'Workshop')),
  track TEXT NOT NULL,
  role TEXT NOT NULL,
  detail TEXT NOT NULL,
  sort INTEGER NOT NULL
);

CREATE TABLE event_link (
  event_slug TEXT NOT NULL REFERENCES event (slug),
  label TEXT NOT NULL CHECK (label IN ('Certificate', 'Project', 'Slides')),
  href TEXT NOT NULL,
  sort INTEGER NOT NULL
);

CREATE TABLE note (
  slug TEXT PRIMARY KEY,
  date TEXT NOT NULL CHECK (date GLOB '[0-9][0-9][0-9][0-9]-[0-1][0-9]-[0-3][0-9]'),
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('draft', 'published'))
);

CREATE TABLE note_tag (
  note_slug TEXT NOT NULL REFERENCES note (slug),
  tag TEXT NOT NULL,
  sort INTEGER NOT NULL,
  PRIMARY KEY (note_slug, tag)
);

CREATE TABLE post (
  slug TEXT PRIMARY KEY,
  date TEXT NOT NULL CHECK (date GLOB '[0-9][0-9][0-9][0-9]-[0-1][0-9]-[0-3][0-9]'),
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  href TEXT,
  status TEXT NOT NULL CHECK (status IN ('draft', 'published')),
  CHECK (status = 'draft' OR href IS NOT NULL)
);

INSERT INTO profile VALUES (
  'Borworn Kultumyotin',
  'Fullstack developer, third-year IT student at KMUTT',
  'I build web apps in React and TypeScript, and APIs in Node.js with Express and Prisma. I''m looking for a fullstack internship in 2027.',
  'B.Sc. Information Technology, since August 2024',
  'Bangkok',
  'borworn.kultumyotin@gmail.com',
  '/resume.pdf',
  'Last updated November 2026'
);

INSERT INTO link (scope, label, href, sort) VALUES
  ('profile', 'GitHub', 'https://github.com/Byffify', 1),
  ('profile', 'LinkedIn', 'https://linkedin.com/in/borworn-kultumyotin', 2),
  ('profile', 'Fastwork', 'https://fastwork.com/user/web2', 3),
  ('contact', 'GitHub', 'https://github.com/Byffify', 1),
  ('contact', 'LinkedIn', 'https://linkedin.com/in/borworn-kultumyotin', 2),
  ('contact', 'Fastwork', 'https://fastwork.com/user/web2', 3);

INSERT INTO tech (name) VALUES
  ('TypeScript'), ('JavaScript'), ('Python'), ('Java'), ('SQL'), ('HTML/CSS'),
  ('React'), ('Vue.js'), ('Tailwind CSS'), ('Figma'),
  ('Node.js'), ('Express'), ('Spring Boot'), ('Prisma'), ('MySQL'),
  ('Git'), ('Docker'), ('Postman'), ('Vercel'), ('Claude Code'),
  ('Web3'), ('API design'), ('Obsidian'), ('Markdown');

INSERT INTO project VALUES
  ('khonnai', 'Khonnai', 'Startup', 'Co-founder and CTO',
   'Stock, booking and billing app for small wholesale shops. Co-founded with two partners and piloted with one real shop.', 1),
  ('course-registration', 'Course registration system', 'Coursework', 'Backend developer',
   'CRUD API for 9 study plans and course reservations. Team of three, four Agile sprints, deployed with Docker Compose.', 2),
  ('keephub', 'KEEPHUB', 'U-Hackathon 2026', 'Frontend and product spec',
   'Marketplace for selling source code on Avalanche. Wrote the UX/UI spec and API contract for a team of four, and built the React frontend.', 3),
  ('second-brain', 'Second Brain', 'Personal', 'Solo',
   'Knowledge base run by Claude Code over Obsidian notes: 24 sources and 5 working playbooks since November 2026.', 4);

INSERT INTO project_link VALUES
  ('khonnai', 'Live', 'https://khonnaiofficial.vercel.app', 1),
  ('course-registration', 'Code', 'https://github.com/Byffify/intproj25', 1),
  ('keephub', 'Live', 'https://u-hackathon-keephub.vercel.app', 1),
  ('keephub', 'Code', 'https://github.com/Byffify/U-Hackathon-Temporary', 2);

INSERT INTO project_tech VALUES
  ('khonnai', 'React', 1),
  ('khonnai', 'TypeScript', 2),
  ('khonnai', 'Tailwind CSS', 3),
  ('khonnai', 'Figma', 4),
  ('course-registration', 'Node.js', 1),
  ('course-registration', 'Express', 2),
  ('course-registration', 'Prisma', 3),
  ('course-registration', 'MySQL', 4),
  ('course-registration', 'Docker', 5),
  ('keephub', 'React', 1),
  ('keephub', 'Web3', 2),
  ('keephub', 'API design', 3),
  ('second-brain', 'Claude Code', 1),
  ('second-brain', 'Obsidian', 2),
  ('second-brain', 'Markdown', 3);

INSERT INTO skill_group VALUES
  ('Languages', 1),
  ('Frontend', 2),
  ('Backend', 3),
  ('Tools', 4);

INSERT INTO skill VALUES
  ('Languages', 'TypeScript', 1),
  ('Languages', 'JavaScript', 2),
  ('Languages', 'Python', 3),
  ('Languages', 'Java', 4),
  ('Languages', 'SQL', 5),
  ('Languages', 'HTML/CSS', 6),
  ('Frontend', 'React', 1),
  ('Frontend', 'Vue.js', 2),
  ('Frontend', 'Tailwind CSS', 3),
  ('Frontend', 'Figma', 4),
  ('Backend', 'Node.js', 1),
  ('Backend', 'Express', 2),
  ('Backend', 'Spring Boot', 3),
  ('Backend', 'Prisma', 4),
  ('Backend', 'MySQL', 5),
  ('Tools', 'Git', 1),
  ('Tools', 'Docker', 2),
  ('Tools', 'Postman', 3),
  ('Tools', 'Vercel', 4),
  ('Tools', 'Claude Code', 5);

INSERT INTO experience (title, org, period, period_short, detail, sort) VALUES
  ('Teaching assistant, SIT Starter Pack', 'KMUTT', 'July 2025 and July 2026', 'Jul 2025, Jul 2026',
   'Two cohorts, 30+ first-year students in groups of 5 to 6. Taught Python, Git and GitHub, and Design Thinking.', 1);

INSERT INTO event VALUES
  ('u-hackathon-2026', '2026-10', 'U-Hackathon 2026', 'Competition', 'Web3',
   'Team of four; built KEEPHUB (UX/UI spec, API contract, React frontend)',
   'KEEPHUB is a marketplace for selling source code on Avalanche.', 1),
  ('unihack-2026', '2026-08', 'UniHack 2026', 'Competition', 'AI and Safety Challenge',
   'First-round qualifier',
   'Passed the first round out of 462 teams (1,698 people). Owned the situation analysis, decision model, go-to-market plan and app screens.', 2),
  ('case-discovery-2026', '2026-04', 'Chulalongkorn Case Discovery 2026', 'Competition', 'University Track',
   'Participant',
   'Business case on MK Restaurants. Wrote the first five pages: the crisis, market mapping, the Gen Z and millennial persona, and the executive summary.', 3);

INSERT INTO event_link VALUES
  ('u-hackathon-2026', 'Project', '#keephub', 1),
  ('u-hackathon-2026', 'Certificate', 'https://drive.google.com/file/d/1k3Nsl0-F5EVQcgHLyDh0C4O114mC9IVz/view', 2),
  ('unihack-2026', 'Certificate', 'https://contester.life/certificate/3410', 1),
  ('case-discovery-2026', 'Certificate', 'https://contester.life/certificate/3411', 1);

INSERT INTO post VALUES
  ('second-brain-with-claude-code', '2026-11-27', 'How I run a second brain with Claude Code',
   'I built an LLM Wiki in Obsidian, following Andrej Karpathy''s idea: raw sources go into raw/, and the AI keeps wiki/ summarised and linked. Since November 2026 it holds 24 sources and 5 working playbooks.',
   NULL, 'draft');

INSERT INTO note VALUES
  ('design-in-rounds', '2026-11-27', 'Design in rounds, not in one shot',
   'I designed this portfolio in three critique rounds in FigCraft. The score went 6, 7, 7, then 8, and the best change was fixing the hierarchy, not adding effects.',
   'draft'),
  ('verify-in-the-browser', '2026-11-27', 'Verify in the browser, not in the build log',
   'A passing build proved nothing about the copy-to-clipboard button. A real click did.',
   'draft');

INSERT INTO note_tag VALUES
  ('design-in-rounds', 'design', 1),
  ('design-in-rounds', 'process', 2),
  ('verify-in-the-browser', 'testing', 1),
  ('verify-in-the-browser', 'frontend', 2);
