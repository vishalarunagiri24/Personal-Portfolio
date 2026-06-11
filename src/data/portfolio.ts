export const profile = {
  name: "Vishal Arunagiri",
  firstName: "Vishal",
  role: "Software Engineer - 1",
  company: "Critso",
  companyUrl: "https://critso.com",
  location: "Mumbai, India",
  email: "vishalarunagiri17@gmail.com",
  avatar: "https://avatars.githubusercontent.com/u/193346097?v=4",
  tagline:
    "I build fast, thoughtful products across the stack — from pixel-perfect frontends to AI-powered systems.",
  about: [
    "I'm a Software Engineer (SDE-1) at an early-stage startup where I own features end to end — from crafting responsive frontends with React and Next.js to building robust backend services with FastAPI and Node.js, all the way through to containerized deployments with Docker and monitoring via Grafana.",
    "I hold a B.Tech in Computer Engineering from Ramrao Adik Institute of Technology (RAIT), Navi Mumbai. Along the way I've shipped projects spanning satellite-data analytics, deep-learning image classifiers, and neural machine translation pipelines.",
  ],
  roles: [
    "Software Engineer",
    "Full-Stack Developer",
    "AI / ML Enthusiast",
    "Problem Solver",
  ],
};

export const socials = {
  github: "https://github.com/vishalarunagiri24",
  linkedin: "https://www.linkedin.com/in/vishalarunagiri/",
  leetcode: "https://leetcode.com/u/vishalarunagiri/",
  x: "https://x.com/iamleo24_",
  discord: "https://discord.com/users/imleo24",
  email: "mailto:vishalarunagiri17@gmail.com",
};

export type Skill = { name: string; icon: string };

const devicon = (slug: string, variant = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${slug}/${slug}-${variant}.svg`;

const simpleicon = (slug: string) => `https://cdn.simpleicons.org/${slug}`;

export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "Languages",
    skills: [
      { name: "TypeScript", icon: devicon("typescript") },
      { name: "JavaScript", icon: devicon("javascript") },
      { name: "Python", icon: devicon("python") },
      { name: "Go", icon: devicon("go", "original-wordmark") },
      { name: "Rust", icon: devicon("rust", "original") },
      { name: "C++", icon: devicon("cplusplus") },
      { name: "Java", icon: devicon("java") },
      { name: "C", icon: devicon("c") },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: devicon("react") },
      { name: "Next.js", icon: devicon("nextjs") },
      { name: "Redux", icon: devicon("redux") },
      { name: "Tailwind CSS", icon: devicon("tailwindcss") },
      { name: "HTML5", icon: devicon("html5") },
      { name: "CSS3", icon: devicon("css3") },
      { name: "Bootstrap", icon: devicon("bootstrap") },
    ],
  },
  {
    title: "Backend & APIs",
    skills: [
      { name: "FastAPI", icon: devicon("fastapi") },
      { name: "Hono", icon: simpleicon("hono") },
      { name: "Node.js", icon: devicon("nodejs") },
      { name: "GraphQL", icon: devicon("graphql") },
      { name: "Postman", icon: simpleicon("postman") },
      { name: "SQLAlchemy + Alembic", icon: devicon("sqlalchemy") },
      { name: "Celery", icon: simpleicon("celery") },
      { name: "Tauri", icon: devicon("tauri") },
      { name: "TensorFlow", icon: devicon("tensorflow") },
    ],
  },
  {
    title: "Databases & Caching",
    skills: [
      { name: "PostgreSQL", icon: devicon("postgresql") },
      { name: "Supabase", icon: simpleicon("supabase") },
      { name: "SQLite", icon: devicon("sqlite") },
      { name: "Redis", icon: devicon("redis") },
      { name: "MongoDB", icon: devicon("mongodb") },
    ],
  },
  {
    title: "Tools & Infra",
    skills: [
      { name: "Docker", icon: devicon("docker") },
      { name: "Nginx", icon: devicon("nginx", "original") },
      { name: "Grafana", icon: devicon("grafana") },
      { name: "Git", icon: devicon("git") },
      { name: "AWS", icon: devicon("amazonwebservices", "original-wordmark") },
      { name: "Cloudflare R2", icon: simpleicon("cloudflare") },
      { name: "MinIO", icon: simpleicon("minio") },
      { name: "Figma", icon: devicon("figma") },
    ],
  },
];

export type Project = {
  title: string;
  repo: string;
  description: string;
  highlights: string[];
  tags: string[];
  language: string;
  languageColor: string;
  github: string;
  live?: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    title: "BloomWatch",
    repo: "bloomwatch",
    language: "Python",
    languageColor: "#3572A5",
    description:
      "Real-time vegetation monitoring platform powered by NASA MODIS & GIBS satellite data — tracks plant health, detects bloom events, and forecasts NDVI trends with LSTM neural networks.",
    highlights: [
      "Real-time NDVI analysis for any coordinates on Earth",
      "LSTM-driven bloom detection & vegetation forecasting",
      "Interactive maps with location-based agricultural insights",
    ],
    tags: ["Python", "FastAPI", "React", "LSTM", "NASA MODIS"],
    github: "https://github.com/vishalarunagiri24/BloomWatch",
    live: "https://github.com/vishalarunagiri24/BloomWatch",
    featured: true,
  },
  {
    title: "Tea Leaf Disease Detection",
    repo: "tea-leaf-disease-detection",
    language: "Jupyter Notebook",
    languageColor: "#DA5B0B",
    description:
      "Deep-learning image classifier that detects six tea leaf diseases using a fine-tuned VGG19, reaching 95.07% accuracy on a 5,800+ image dataset — with Grad-CAM heatmaps highlighting infected regions.",
    highlights: [
      "95.07% test accuracy via transfer learning & augmentation",
      "Grad-CAM visual explanations of infected leaf regions",
      "Live Streamlit app for instant predictions",
    ],
    tags: ["TensorFlow", "Keras", "VGG19", "OpenCV", "Streamlit"],
    github:
      "https://github.com/vishalarunagiri24/Tea-Leaf-Disease-Detection-using-Deep-Learning",
    live: "https://tea-leaf-disease-detection-using-deep-learning-24.streamlit.app/",
    featured: true,
  },
  {
    title: "Subtitle Translation & Validation (NMT)",
    repo: "subtitle-nmt-validator",
    language: "JavaScript",
    languageColor: "#f1e05a",
    description:
      "Full-stack platform that translates .srt subtitle files between languages using MarianMT, then back-translates and scores semantic similarity so reviewers can catch low-quality lines.",
    highlights: [
      "Neural machine translation with Hugging Face MarianMT",
      "Back-translation pipeline with semantic similarity scoring",
      "JWT auth, file uploads, and MongoDB persistence",
    ],
    tags: ["React", "Node.js", "PyTorch", "Transformers", "MongoDB"],
    github:
      "https://github.com/vishalarunagiri24/Subtitle-Translation-And-Back-Translation-Validation-Using-NMT",
    live: "https://github.com/vishalarunagiri24/Subtitle-Translation-And-Back-Translation-Validation-Using-NMT",
    featured: true,
  },
];

export const experience = [
  {
    role: "Software Engineer - 1 (SDE-1)",
    company: "Critso",
    period: "May 2026 — Present",
    location: "Mumbai, India",
    points: [
      "Architected and shipped full-stack product features solo — spanning freemium enforcement, role-based audit logs, auth-lockout hardening, and a public waitlist system — all delivered end to end from schema design to production UI.",
      "Designed Redis + Celery job pipelines for AI image generation — immediate submission, single-input fan-out to multiple outputs, and queueing fixes.",
      "Own alerts, metrics and monitoring across services with Grafana, running everything in Docker over FastAPI/Hono backends and Postgres/SQLite/Redis.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Critso",
    period: "Jan 2026 — May 2026",
    location: "Mumbai, India",
    points: [
      "Built and shipped product UI features with React, Next.js, Redux, and Tailwind CSS — forms, dashboards, and template flows.",
      "Wired frontends to FastAPI services end to end, and contributed to the Tauri desktop build of the product.",
      "Converted to a full-time SDE-1 role at the end of the internship.",
    ],
  },
];

export const education = {
  degree: "B.Tech in Computer Engineering",
  school: "Ramrao Adik Institute of Technology (RAIT), Navi Mumbai",
  period: "2022 — 2026",
};

export const navLinks = [
  { index: "01", label: "About", href: "#about" },
  { index: "02", label: "Journey", href: "#journey" },
  { index: "03", label: "Stack", href: "#stack" },
  { index: "04", label: "Work", href: "#work" },
  { index: "05", label: "Contact", href: "#contact" },
];

export const stats = [
  { value: 3, suffix: "+", decimals: 0, label: "projects shipped" },
  { value: 112, suffix: "", decimals: 0, label: "leetcode problems solved" },
  { value: 25, suffix: "+", decimals: 0, label: "technologies in the toolbox" },
  { value: 4, suffix: "", decimals: 0, label: "years of building" },
];

export const journey = [
  {
    year: "2022 — 2026",
    label: "The Foundation",
    title: "Started B.Tech in Computer Engineering at RAIT",
    points: [
      "Began Computer Engineering at Ramrao Adik Institute of Technology, Navi Mumbai — building strong fundamentals in data structures, algorithms, OS, and DBMS.",
      "Solved 110+ LeetCode problems alongside coursework, while learning the MERN stack (MongoDB, Express, React, Node.js) hands-on.",
      "Put it all into practice by building the projects featured in the Work section below — from full-stack apps to deep-learning systems.",
    ],
  },
  {
    year: "2026",
    label: "The Proving Ground",
    title: "Software Engineer Intern at Critso",
    points: [
      "Developed and shipped product UI features — forms, dashboards, and template flows — using React, Next.js, Redux, and Tailwind CSS.",
      "Integrated frontends with FastAPI services end to end and contributed to the product's Tauri desktop build.",
      "Earned a full-time SDE-1 offer within five months of shipping.",
    ],
  },
  {
    year: "2026",
    label: "The Leap",
    title: "Went full-time as SDE-1 at Critso",
    points: [
      "Own product features end to end: freemium limits & enforcement, audit-log and admin visibility, auth-lockout hardening, and the public waitlist flow.",
      "Architected Redis + Celery job pipelines that fan a single input into multiple AI-generated outputs with immediate job submission and reliable queueing.",
      "Set up alerts, metrics, and Grafana monitoring across services; run Dockerized workloads over FastAPI/Hono backends with PostgreSQL, SQLite, and Redis.",
    ],
  },
];
