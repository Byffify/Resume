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
   'Two cohorts, 30+ first-year students in groups of 5 to 6. Taught Python, Git and GitHub, and Design Thinking.', 1),
  ('UniHack 2026, AI and Safety track', 'Hackathon', 'August 2026', 'Aug 2026',
   'Passed the first round out of 462 teams (1,698 people). Owned the problem framing, UI and go-to-market.', 2);
