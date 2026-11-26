export const profile = {
  name: "Borworn Kultumyotin",
  headline: "Fullstack developer, third-year IT student at KMUTT",
  summary:
    "I build web apps in React and TypeScript, and APIs in Node.js with Express and Prisma. I'm looking for a fullstack internship in 2027.",
  school: "KMUTT, School of Information Technology (SIT), Bangkok",
  study: "B.Sc. Information Technology, Year 3, since August 2024",
  links: [
    { label: "GitHub", href: "https://github.com/Byffify" },
    { label: "LinkedIn", href: "https://linkedin.com/in/borworn-kultumyotin" },
    { label: "Resume PDF", href: "/resume.pdf" },
  ],
  email: "borworn.kultumyotin@gmail.com",
  primary: { label: "Email me", href: "mailto:borworn.kultumyotin@gmail.com" },
};

export const projects = [
  {
    slug: "khonnai",
    title: "Khonnai",
    kind: "Startup",
    role: "Co-founder and CTO",
    summary:
      "Stock, booking and billing app for small wholesale shops. Co-founded with two partners and piloted with one real shop.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Figma"],
    links: [{ label: "Live", href: "https://khonnaiofficial.vercel.app" }],
  },
  {
    slug: "course-registration",
    title: "Course registration system",
    kind: "Coursework",
    role: "Backend developer",
    summary: "CRUD API for 9 study plans and course reservations. Team of three, four Agile sprints, deployed with Docker Compose.",
    stack: ["Node.js", "Express", "Prisma", "MySQL", "Docker"],
    links: [{ label: "Code", href: "https://github.com/Byffify/intproj25" }],
  },
  {
    slug: "keephub",
    title: "KEEPHUB",
    kind: "U-Hackathon 2026",
    role: "Frontend and product spec",
    summary: "Marketplace for selling source code on Avalanche. Wrote the UX/UI spec and API contract for a team of four, and built the React frontend.",
    stack: ["React", "Web3", "API design"],
    links: [
      { label: "Live", href: "https://u-hackathon-keephub.vercel.app" },
      { label: "Code", href: "https://github.com/Byffify/U-Hackathon-Temporary" },
    ],
  },
  {
    slug: "second-brain",
    title: "Second Brain",
    kind: "Personal",
    role: "Solo",
    summary: "Knowledge base run by Claude Code over Obsidian notes: 24 sources and 5 working playbooks since November 2026.",
    stack: ["Claude Code", "Obsidian", "Markdown"],
    links: [],
  },
];

export const experience = [
  {
    title: "Teaching assistant, SIT Starter Pack",
    org: "KMUTT",
    period: "July 2025 and July 2026",
    detail: "Two cohorts, 30+ first-year students in groups of 5 to 6. Taught Python, Git and GitHub, and Design Thinking.",
  },
  {
    title: "UniHack 2026, AI and Safety track",
    org: "Hackathon",
    period: "August 2026",
    detail: "Passed the first round out of 462 teams (1,698 people). Owned the problem framing, UI and go-to-market.",
  },
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "Java", "SQL", "HTML/CSS"] },
  { group: "Frontend", items: ["React", "Vue.js", "Tailwind CSS", "Figma"] },
  { group: "Backend", items: ["Node.js", "Express", "Spring Boot", "Prisma", "MySQL"] },
  { group: "Tools", items: ["Git", "Docker", "Postman", "Vercel", "Claude Code"] },
];
