export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  type: "featured" | "secondary";
  category: string;
  stack: string[];
  role: string;
  period: string;
  company?: string;
  proprietary?: boolean;
  liveUrl?: string;
  githubUrl?: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
}

export const FEATURED_PROJECTS: Project[] = [
  {
    slug: "multi-swebench",
    title: "Multi-SWE-Bench LLM Evaluation Pipeline",
    subtitle: "Can an AI agent autonomously fix real Rust bugs?",
    description:
      "An end-to-end evaluation infrastructure that tests whether a frontier LLM, acting as an autonomous coding agent, can read GitHub issue descriptions, explore real codebases inside Docker containers, and produce patches that fix bugs — all without human guidance. Evaluated Kimi K2.5 via AWS Bedrock across 239 real-world Rust issues from 10 popular repositories.",
    type: "featured",
    category: "AI / LLM Evaluation",
    stack: [
      "Python 3.12",
      "OpenHands SDK",
      "AWS Bedrock",
      "Docker",
      "HuggingFace",
      "Pandas",
      "Pytest",
      "GitHub Actions",
      "Jinja2",
      "Pyright",
      "Ruff",
    ],
    role: "Sole Developer",
    period: "2025",
    githubUrl: "https://github.com/07Kaustubh/multi-swebench-eval",
    metrics: [
      { label: "Rust Issues Evaluated", value: "239" },
      { label: "Temperature Configs", value: "4" },
      { label: "Repos Covered", value: "10" },
      { label: "Unit Tests", value: "24" },
    ],
    highlights: [
      "Designed a 4-stage pipeline: Data ingestion from HuggingFace → Docker image build per repo → Multi-temperature LLM inference (up to 500 turns/task) → Pass@K evaluation against repo test suites",
      "Implemented unbiased Pass@K estimator (Chen et al. 2021) with per-instance breakdown across 4 temperature variants (0.0, 0.2, 0.5, 0.8)",
      "Built a 450+ line trajectory analyzer that extracts behavioral patterns from agent tool-use across thousands of turns",
      "Created automated failure mode classification: no_patch, timeout, test_failure, compile_error — enabling targeted model improvements",
      "End-to-end orchestrated via Makefile + bash pipeline covering data prep, Docker builds, inference runs, and evaluation — fully reproducible",
    ],
  },
  {
    slug: "tcueol-store",
    title: "Production Management Platform",
    subtitle: "Manufacturing execution system for IoT device assembly lines",
    description:
      "A full-stack Manufacturing Execution System (MES) that tracks IoT telematics devices through a multi-stage production pipeline — from raw material receiving through EMS testing, quality control, firmware configuration, label printing, and final packing. Includes a complete warehouse management module with FIFO material allocation.",
    type: "featured",
    category: "Full-Stack Web / IoT",
    company: "Zenithra Tech (MapMyIndia)",
    proprietary: true,
    stack: [
      "Flask",
      "React 18",
      "MongoDB",
      "Socket.IO",
      "Docker",
      "PyJWT",
      "Pandas",
      "XlsxWriter",
      "Vite",
    ],
    role: "Lead Developer",
    period: "2024 – Present",
    metrics: [
      { label: "Production Stations", value: "7" },
      { label: "User Roles", value: "10+" },
      { label: "Device Types", value: "5+" },
      { label: "Real-time Updates", value: "Socket.IO" },
    ],
    highlights: [
      "Architected a database-per-device-type pattern where each product variant gets its own MongoDB database, with a service locator pattern (allDb dictionary) mapping device names to DeviceManager instances at startup",
      "Built 7 production stations (EMS Tester, QC Inspector, Config Burner, Printer, Packer, etc.) each with role-specific dashboards and workflows",
      "Implemented warehouse FIFO material allocation with inbound/outbound tracking, rejection management, and real-time inventory updates via Socket.IO",
      "Designed a Blueprint-based Flask architecture with separate route/controller layers for Info, Store, Device Admin, and Store Admin modules",
      "Built Excel-based EOL report generation and GitHub-powered firmware distribution for factory floor updates",
    ],
  },
  {
    slug: "zentrack-debug",
    title: "IoT Device Configuration Tool",
    subtitle: "JSON-driven desktop app with multi-protocol hardware communication",
    description:
      "A PyQt5 desktop application for configuring and debugging IoT telematics devices. The UI is entirely JSON-driven — hardware engineers define parameter screens in JSON config files, and the app dynamically renders them without changing Python code. Supports Serial, USB, BLE, and TCP transports with a custom binary protocol.",
    type: "featured",
    category: "Desktop / IoT / Hardware",
    company: "Zenithra Tech (MapMyIndia)",
    proprietary: true,
    stack: [
      "Python",
      "PyQt5",
      "pyserial",
      "bleak (BLE)",
      "pyusb",
      "TCP Sockets",
      "CRC-8",
      "PyInstaller",
      "httpx",
    ],
    role: "Lead Developer",
    period: "2024 – Present",
    metrics: [
      { label: "Transport Protocols", value: "4" },
      { label: "Config Screens", value: "JSON-driven" },
      { label: "Protocol Integrity", value: "CRC-8" },
      { label: "Architecture", value: "Refactored" },
    ],
    highlights: [
      "Designed a JSON-driven dynamic UI system where hardware engineers define device parameter screens (fields, types, protocol codes) in JSON — zero Python code changes to support new device profiles",
      "Implemented a custom binary protocol ($ZEN) with CRC-8 integrity checking, command queuing with retry logic, and timeout handling across all transport types",
      "Abstracted 4 communication transports (Serial RS-232, USB, Bluetooth Low Energy, TCP) behind a unified CommunicationManager interface",
      "Led a full architectural refactor from a monolithic 3000+ line file into a modular, service-oriented architecture: UI factories, command processing, transport management, and protocol services",
      "Built auto-update functionality and remote config fetching from a companion server API, enabling field engineers to stay current without manual installs",
    ],
  },
];

export const SECONDARY_PROJECTS: Project[] = [
  {
    slug: "hrms-lite",
    title: "HRMS Lite",
    subtitle: "Employee management with interactive dashboard",
    description:
      "A lightweight Human Resource Management System with employee CRUD, daily attendance tracking, and an interactive dashboard with charts and drill-down modals. Full dark mode, responsive mobile layout, skeleton loading.",
    type: "secondary",
    category: "Full-Stack Web",
    stack: ["React 19", "FastAPI", "MongoDB", "Tailwind CSS", "Recharts", "Vite"],
    role: "Sole Developer",
    period: "2025",
    liveUrl: "https://frontend-seven-theta-75.vercel.app",
    githubUrl: "https://github.com/07Kaustubh/hrms-lite",
    metrics: [],
    highlights: [],
  },
  {
    slug: "supa-social",
    title: "LinkUp Social App",
    subtitle: "Full-featured social media mobile app",
    description:
      "A social media mobile app built with React Native (Expo) and Supabase. Rich-text posts with images/videos, real-time notifications via Supabase Realtime, like/comment system, and file-based routing.",
    type: "secondary",
    category: "Mobile App",
    stack: ["React Native", "Expo", "Supabase", "PostgreSQL", "Zustand"],
    role: "Sole Developer",
    period: "2024",
    githubUrl: "https://github.com/07Kaustubh/supa-social-app",
    metrics: [],
    highlights: [],
  },
  {
    slug: "easifymart",
    title: "EasifyMart",
    subtitle: "Full-stack e-commerce with Stripe payments",
    description:
      "A MERN-stack e-commerce platform with product browsing, cart with variation support, multi-step Stripe checkout, JWT auth, and user dashboard with order history, wishlist, and address management.",
    type: "secondary",
    category: "Full-Stack Web",
    stack: ["React", "Express", "MongoDB", "Stripe", "Vite", "Cypress"],
    role: "Sole Developer",
    period: "2024",
    githubUrl: "https://github.com/07Kaustubh/EasifyMart",
    metrics: [],
    highlights: [],
  },
  {
    slug: "clustal-gym",
    title: "Clustal Gym App",
    subtitle: "Mobile gym attendance & subscription platform",
    description:
      "A React Native (Expo) mobile app for gym attendance tracking via QR code scanning, subscription management, and analytics. Backend with Express, MongoDB, Twilio SMS OTP, and JWT auth.",
    type: "secondary",
    category: "Mobile App",
    stack: ["React Native", "Expo", "Node.js", "MongoDB", "Twilio"],
    role: "Full-Stack Developer",
    period: "2024",
    metrics: [],
    highlights: [],
  },
];

export const ALL_PROJECTS = [...FEATURED_PROJECTS, ...SECONDARY_PROJECTS];
