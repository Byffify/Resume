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
  stat_value TEXT,
  stat_label TEXT,
  sort INTEGER NOT NULL,
  CHECK ((stat_value IS NULL) = (stat_label IS NULL))
);

CREATE TABLE project_stat (
  project_slug TEXT PRIMARY KEY REFERENCES project (slug),
  value TEXT NOT NULL,
  label TEXT NOT NULL
);

CREATE TABLE project_flow_step (
  project_slug TEXT NOT NULL REFERENCES project (slug),
  step TEXT NOT NULL,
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

CREATE TABLE event_photo (
  event_slug TEXT NOT NULL REFERENCES event (slug),
  src TEXT NOT NULL CHECK (src GLOB '/events/*'),
  alt TEXT NOT NULL,
  sort INTEGER NOT NULL
);

CREATE TABLE event_takeaway (
  event_slug TEXT NOT NULL REFERENCES event (slug),
  text TEXT NOT NULL,
  sort INTEGER NOT NULL
);

CREATE TABLE event_credit (
  event_slug TEXT PRIMARY KEY REFERENCES event (slug),
  name TEXT NOT NULL,
  href TEXT NOT NULL
);

CREATE TABLE certification (
  slug TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  issuer TEXT NOT NULL,
  date TEXT NOT NULL CHECK (date GLOB '[0-9][0-9][0-9][0-9]-[0-1][0-9]'),
  credential_id TEXT NOT NULL,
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
  body TEXT,
  CHECK (status = 'draft' OR href IS NOT NULL)
);

INSERT INTO profile VALUES (
  'Borworn Kultumyotin',
  'Fullstack developer, third-year IT student at KMUTT',
  'I build web apps in React and TypeScript, and APIs in Node.js with Express and Prisma. I''m looking for a fullstack or backend developer internship in 2027.',
  'B.Sc. Information Technology, Full-Stack track, Aug 2024 to May 2028 · GPA 3.45',
  'Bangkok',
  'borworn.kultumyotin@gmail.com',
  'https://drive.google.com/file/d/19foiZur_l5mYCJDcmMSAyQjj-TNImIYw/view',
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
  ('Node.js'), ('Express'), ('Spring Boot'), ('Prisma'), ('MySQL'), ('Database'),
  ('Git'), ('Docker'), ('Postman'), ('Vercel'), ('Claude Code'),
  ('Web3'), ('Avalanche'), ('API design'), ('Obsidian'), ('Markdown'),
  ('Codex'), ('Make'), ('Google Sheets'), ('Gmail'),
  ('Bootstrap'), ('Business analysis'), ('Business Model Canvas'), ('Lean Startup'), ('Project planning');

INSERT INTO project VALUES
  ('khonnai', 'Khonnai', 'Startup', 'Co-founder and CTO',
   'Stock, reservation and billing app for small SME shops, built by a team of three. Gathered requirements on-site with our pilot shop, designed the UI, built the React and TypeScript frontend, and fixed all 7 issues from the pilot usability test.', 1),
  ('course-registration', 'Course registration system', 'Coursework', 'Backend developer',
   'CRUD API for 9 study plans and course reservations. Team of three, four Agile sprints, deployed with Docker Compose.', 2),
  ('keephub', 'KEEPHUB', 'U-Hackathon 2026', 'Frontend and product spec',
   'Marketplace for selling source code on Avalanche. Wrote the UX/UI spec and API contract for a team of four, and built the React frontend.', 3),
  ('second-brain', 'Second Brain', 'Personal', 'Solo',
   'Knowledge base run by Claude Code over Obsidian notes: 24 sources and 5 working playbooks since November 2026.', 4),
  ('two-cars-waitlist', '2Cars waitlist automation', 'Startup idea', 'Automation',
   'Before pivoting to Khonnai, I automated the waitlist of an earlier idea. A Make scenario takes each landing-page sign-up from a webhook, logs it in Google Sheets and sends a welcome email from Gmail.', 5);

INSERT INTO project_stat VALUES
  ('khonnai', '7/7', 'issues from the pilot usability test fixed'),
  ('course-registration', '9', 'study plans served by the API'),
  ('second-brain', '24', 'sources and 5 working playbooks');

INSERT INTO project_flow_step VALUES
  ('keephub', 'UX/UI spec', 1), ('keephub', 'API contract', 2), ('keephub', 'React frontend', 3),
  ('two-cars-waitlist', 'Webhook', 1), ('two-cars-waitlist', 'Google Sheets', 2), ('two-cars-waitlist', 'Gmail', 3);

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
  ('keephub', 'Avalanche', 3),
  ('keephub', 'API design', 4),
  ('keephub', 'Codex', 5),
  ('second-brain', 'Claude Code', 1),
  ('second-brain', 'Obsidian', 2),
  ('second-brain', 'Markdown', 3),
  ('two-cars-waitlist', 'Make', 1),
  ('two-cars-waitlist', 'Google Sheets', 2),
  ('two-cars-waitlist', 'Gmail', 3),
  ('two-cars-waitlist', 'Codex', 4);

INSERT INTO skill_group VALUES
  ('Languages', 1),
  ('Frontend', 2),
  ('Backend', 3),
  ('Tools', 4),
  ('Product and business', 5);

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
  ('Frontend', 'Bootstrap', 4),
  ('Frontend', 'Figma', 5),
  ('Backend', 'Node.js', 1),
  ('Backend', 'Express', 2),
  ('Backend', 'Spring Boot', 3),
  ('Backend', 'Prisma', 4),
  ('Backend', 'Database', 5),
  ('Tools', 'Git', 1),
  ('Tools', 'Docker', 2),
  ('Tools', 'Postman', 3),
  ('Tools', 'Vercel', 4),
  ('Tools', 'Claude Code', 5),
  ('Tools', 'Codex', 6),
  ('Tools', 'Make', 7),
  ('Product and business', 'Business analysis', 1),
  ('Product and business', 'Business Model Canvas', 2),
  ('Product and business', 'Lean Startup', 3),
  ('Product and business', 'Project planning', 4);

INSERT INTO experience (title, org, period, period_short, detail, stat_value, stat_label, sort) VALUES
  ('Teaching assistant, SIT Starter Pack', 'KMUTT', 'July 2025 and July 2026', 'Jul 2025, Jul 2026',
   'SIT Starter Pack batches 31 and 32. Taught Python basics and Git and GitHub workflows such as branching and collaborative coding, ran Design Thinking sessions, mentored 30+ first-year students one-on-one, and co-designed lesson plans with the TA team.',
   '30+', 'first-year students mentored one-on-one', 1);

INSERT INTO event VALUES
  ('kbtg-meetup-2026', '2026-11', 'KBTG Meetup: Building What Matters', 'Seminar', 'Product in the AI era',
   'Attendee',
   'Panel with KBTG, Fastwork and Paypers AI on building features that serve both users and the business when AI makes building fast.', 1),
  ('poteto-pstack-2026', '2026-11', 'Poteto on shipping thousands of PRs a month at SpaceX', 'Seminar', 'Coding with AI agents',
   'Attendee (online)',
   'Matt Pocock''s live stream with Poteto, creator of pstack, on running coding agents that ship about 2,500 pull requests a month.', 2),
  ('9arm-podcast-ck-2026', '2026-11', '9arm on how AI is changing software engineering', 'Seminar', 'AI and software careers',
   'Attendee (online)',
   'CK Cheong''s podcast, episode 50, with 9arm on AI hardware, the AI bubble, and what AI means for software engineers.', 3),
  ('u-hackathon-2026', '2026-10', 'U-Hackathon 2026', 'Competition', 'Web3',
   'Team of four; built KEEPHUB (UX/UI spec, API contract, React frontend)',
   'KEEPHUB is a marketplace for selling source code on Avalanche.', 4),
  ('unihack-2026', '2026-08', 'UniHack 2026', 'Competition', 'AI and Safety Challenge',
   'First-round qualifier',
   'Passed the first round out of 462 teams (1,698 people). Owned the situation analysis, decision model, go-to-market plan and app screens.', 5),
  ('case-discovery-2026', '2026-04', 'Chulalongkorn Case Discovery 2026', 'Competition', 'University Track',
   'First-round submission',
   'Business case on MK Restaurants. Wrote the first five pages: the crisis, market mapping, the Gen Z and millennial persona, and the executive summary.', 6);

INSERT INTO event_link VALUES
  ('u-hackathon-2026', 'Project', '#keephub', 1),
  ('u-hackathon-2026', 'Certificate', 'https://drive.google.com/file/d/1k3Nsl0-F5EVQcgHLyDh0C4O114mC9IVz/view', 2),
  ('unihack-2026', 'Certificate', 'https://contester.life/certificate/3410', 1),
  ('case-discovery-2026', 'Certificate', 'https://contester.life/certificate/3411', 1);

INSERT INTO event_photo VALUES
  ('kbtg-meetup-2026', '/events/kbtg-meetup-2026/2.webp', 'Four panelists on stools in front of a screen titled What Matters, with speaker cards for KBTG, Fastwork and Paypers', 1),
  ('kbtg-meetup-2026', '/events/kbtg-meetup-2026/1.webp', 'Attendees talking in small groups on tiered wooden seating', 2),
  ('kbtg-meetup-2026', '/events/kbtg-meetup-2026/3.webp', 'Group photo of speakers and attendees giving a thumbs up on the tiered seating', 3);

INSERT INTO event_takeaway VALUES
  ('kbtg-meetup-2026', 'Data drives small improvements; a leap needs a belief backed by reasons: why build it, for whom, and why they would pick you.', 1),
  ('kbtg-meetup-2026', 'AI is a fast car. Without a clear goal it only hits the wall sooner.', 2),
  ('kbtg-meetup-2026', 'Define the ideal customer profile tightly, and solve the pain they can no longer stand. Willingness to pay, not free sign-ups, proves product-market fit.', 3),
  ('kbtg-meetup-2026', 'Settle feature debates with the North Star metric, ship, and cut what nobody uses. Users touch about 20% of features.', 4),
  ('kbtg-meetup-2026', 'Teams turn super T-shaped: at Paypers, ten people serve thousands of businesses because designers and QA also ship code.', 5),
  ('kbtg-meetup-2026', 'The hard part is no longer tools but the cognitive load of reviewing everything AI produces.', 6),
  ('kbtg-meetup-2026', 'Obviously-AI work gets rejected on instinct. Taste, care for detail, and your own strengths still set a product apart.', 7),
  ('poteto-pstack-2026', 'Build trust in agents one rung at a time. The more you can trust their output, the bigger the work you hand over and the more agents you can run at once.', 1),
  ('poteto-pstack-2026', 'Run a Michelin kitchen, not a software factory. The engineer''s main job becomes preparing the environment: skills, tools and the code itself. Every dish still carries your name.', 2),
  ('poteto-pstack-2026', 'If you pick one skill, pick verification. An agent that can run the app, click through it and read its own traces can improve its work, and that is what makes the loop real.', 3),
  ('poteto-pstack-2026', 'Make code hard to write wrong. Each time an agent slips, turn the mistake into a lint rule or a constraint in the code, so the next agent hits the rule instead of having to remember it.', 4),
  ('poteto-pstack-2026', 'Split the inner loop, agents coding toward a goal, from the outer loop, bug reports arriving from Slack, Linear or X. A coordinator agent hands the work to sub-agents, and much of the 2,500 PRs a month is gardening, not new features.', 5),
  ('poteto-pstack-2026', 'Spot-check instead of reviewing every PR. When several agents make the same mistake, fix the environment, not the agent. Letting agents merge still has no clear answer for work that is hard to verify or undo, like medicine or finance.', 6),
  ('poteto-pstack-2026', 'A skill is just a workflow written in words. Have an agent read your old chats, find what you keep correcting or repeating, and turn it into a skill or a lint rule.', 7),
  ('9arm-podcast-ck-2026', 'A CPU can do everything; a GPU does one thing, multiplying numbers, massively in parallel. Chips built only for AI are faster and cheaper, but a GPU is the safer bet because it still has other uses if the AI bubble pops.', 1),
  ('9arm-podcast-ck-2026', 'An LLM predicts the next word so well that it looks smart, yet it still miscounts letters. AGI is not close: internet data is nearly used up, real-world data is hard to collect, and AI lacks the curiosity to ask back.', 2),
  ('9arm-podcast-ck-2026', 'Money is circling among a few big players such as OpenAI, AMD, Nvidia and Oracle, which is worrying. If the bubble bursts, AI should recover like after the dot-com crash, because the data centers and power plants remain useful.', 3),
  ('9arm-podcast-ck-2026', 'AI now writes in a minute the scripts that used to take three hours, and can replace much junior and mid-level work. What stays human is system design, steering AI the right way, and catching it when it is wrong.', 4),
  ('9arm-podcast-ck-2026', 'Students should build real projects with AI, then take them apart to see how they work. Aim for large, nation-scale systems, and being a generalist keeps more doors open in the long run.', 5);

INSERT INTO event_credit VALUES
  ('kbtg-meetup-2026', 'KBTG', 'https://www.facebook.com/share/p/1LkfNqUad8/');

INSERT INTO certification VALUES
  ('fundamentals-of-vuejs', 'Fundamentals of VueJS', 'Board Infinity', '2026-02', '0WXHP17LJ61U', 'https://www.coursera.org/account/accomplishments/records/0WXHP17LJ61U', 1),
  ('learn-tailwind-css', 'Learn Tailwind CSS', 'Scrimba', '2026-02', 'PDN61PY50X4R', 'https://www.coursera.org/account/accomplishments/records/PDN61PY50X4R', 2),
  ('learn-bootstrap', 'Learn Bootstrap', 'Scrimba', '2026-02', '8CG9AZ6RV8PJ', 'https://www.coursera.org/account/accomplishments/records/8CG9AZ6RV8PJ', 3);

INSERT INTO post VALUES
  ('second-brain-with-claude-code', '2026-11-27', 'How I run a second brain with Claude Code',
   'I built an LLM Wiki in Obsidian, following Andrej Karpathy''s idea: raw sources go into raw/, and the AI keeps wiki/ summarised and linked. Since November 2026 it holds 24 sources and 5 working playbooks.',
   NULL, 'draft',
   'I wrote a workflow where Claude Code records what I learn into Obsidian. Each note is a node linked to related ones, so when I start something new I can pull back what I had forgotten, or still remember, to help me decide.

On top of that I wrote my own playbooks: one for coding, one for my resume, and one for how I work. Claude Code follows them as my AI assistant.');

INSERT INTO note VALUES
  ('design-in-rounds', '2026-11-27', 'Design in rounds, not in one shot',
   'I designed this portfolio in three critique rounds in FigCraft. The score went 6, 7, 7, then 8, and the best change was fixing the hierarchy, not adding effects.',
   'published'),
  ('verify-in-the-browser', '2026-11-27', 'Verify in the browser, not in the build log',
   'A passing build proved nothing about the copy-to-clipboard button. A real click did.',
   'published');

INSERT INTO note_tag VALUES
  ('design-in-rounds', 'design', 1),
  ('design-in-rounds', 'process', 2),
  ('verify-in-the-browser', 'testing', 1),
  ('verify-in-the-browser', 'frontend', 2);
