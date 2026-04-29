export const PERSONAL = {
  name: "Kaustubh Bhargava",
  title: "Full-Stack Developer",
  tagline: "I build production systems that track devices, evaluate LLMs, and ship real products.",
  description:
    "Software Developer at Zenithra Tech (MapMyIndia) building IoT manufacturing platforms, desktop debug tools, and LLM evaluation pipelines. B.Tech CSE graduate passionate about systems that work at scale.",
  email: "kaustubhbhargava0705@gmail.com",
  github: "https://github.com/07Kaustubh",
  linkedin: "https://linkedin.com/in/kaustubh-bhargava-56b62b258",
  location: "India",
  resumeUrl: "/resume.pdf",
  available: true,
} as const;

export const EXPERIENCE = [
  {
    role: "Software Developer",
    company: "Zenithra Tech (MapMyIndia)",
    period: "2024 – Present",
    description:
      "Building production management platforms, IoT device configuration tools, and end-of-line testing systems used by factory operators across multiple manufacturing facilities.",
    highlights: [
      "Built a full-stack manufacturing execution system tracking 10K+ IoT devices through 7 production stations",
      "Designed a JSON-driven desktop tool enabling hardware engineers to define device parameter screens without code changes",
      "Architected multi-transport communication (Serial/USB/BLE/TCP) with custom binary protocol and CRC-8 integrity",
    ],
  },
] as const;

export const EDUCATION = [
  {
    degree: "B.Tech, Computer Science & Engineering",
    institution: "University",
    year: "2025",
  },
] as const;

export const SKILLS = {
  languages: ["Python", "TypeScript", "JavaScript", "C++"],
  frontend: ["React", "Next.js", "React Native", "Expo", "Tailwind CSS"],
  backend: ["FastAPI", "Flask", "Node.js", "Express"],
  databases: ["MongoDB", "PostgreSQL", "Supabase"],
  devops: ["Docker", "GitHub Actions", "Vercel", "Render"],
  tools: ["PyQt5", "Git", "Pandas", "Socket.IO"],
  concepts: [
    "REST APIs",
    "Real-time Systems",
    "IoT Protocols",
    "LLM Evaluation",
    "Binary Protocols",
    "Role-Based Access Control",
  ],
} as const;

export const STATS = [
  { label: "Production Systems Built", value: "5+" },
  { label: "IoT Devices Tracked", value: "10K+" },
  { label: "LLM Tasks Evaluated", value: "239" },
  { label: "GitHub Contributions", value: "500+" },
] as const;
