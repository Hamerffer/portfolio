/**
 * Single source of truth — content below comes from public/jai_resume.pdf.
 * Replace any value here and every component updates; nothing is hardcoded elsewhere.
 * Images: drop files in /public/images and update the paths.
 */

export type SocialIcon = "github" | "linkedin" | "mail" | "x";

export interface SocialLink { label: string; handle: string; href: string; icon: SocialIcon }

export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  role: string;
  description: string;
  details: string;
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  /** optional: client / employer work is often private */
  liveUrl?: string;
  sourceUrl?: string;
}

export interface SkillGroup { id: string; label: string; skills: string[] }

export interface ExperienceItem {
  year: string;
  period: string;
  title: string;
  company: string;
  description: string;
  tags: string[];
}

export const profile = {
  name: "Jaiprakash Sharma",
  nickname: "Jai",
  initials: "JS",
  role: "Full-Stack & Mobile Developer",
  availability: "AVAILABLE FOR SELECT PROJECTS",
  tagline: "I'm Jaiprakash Sharma — a full-stack and mobile developer building type-safe APIs, fast React apps and secure React Native products.",
  location: "Kashipur, Uttarakhand",
  timezone: "Asia/Kolkata",
  coordinates: "29.21° N, 78.96° E",
  email: "sharmajp422@gmail.com",
  heroImage: "/images/avatar-hero.svg", // animated (desktop)
  heroImageStatic: "/images/avatar-hero-static.png", // same art, no animation (touch devices)
  heroAlt: "Illustrated anime-style portrait of a developer wearing headphones",
  avatarSmall: "/images/avatar.svg",
  resume: "/jai_resume.pdf",
  avatar: "/images/profile.jpg",
  avatarAlt: "Illustrated anime-style portrait of a developer on an orange background",
  siteTitle: "Jaiprakash Sharma — Full-Stack & Mobile Developer",
  siteDescription:
    "Portfolio of Jaiprakash Sharma, a full-stack and mobile developer working with React, React Native (Expo), TypeScript and Node.js.",
} as const;

export const socials: SocialLink[] = [
  { label: "Email", handle: profile.email, href: `mailto:${profile.email}`, icon: "mail" },
  { label: "LinkedIn", handle: "in/jaiprakash-sharma", href: "https://www.linkedin.com/in/jaiprakash-sharma-517a57347", icon: "linkedin" },
  { label: "GitHub", handle: "@Hamerffer", href: "https://github.com/Hamerffer", icon: "github" },
];

export const hero = {
  tag: "Full-stack & mobile developer · Portfolio 2026",
  proof: "5+ legacy PHP apps modernised to React & Node.js",
  intro: ["I build", "fast, type-safe", "web and mobile apps with React, React Native and Node.js."],
  points: ["Type-safe APIs · Hono + oRPC", "React & React Native (Expo)", "Secure JWT authentication"],
  employer: "Zanthium Technosoft",
  available: "Open to new opportunities",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  heading: ["Beyond code.", "Into creation."],
  lead: "Full-stack and mobile developer who loves crafting seamless user experiences, clean interfaces and high-performance applications.",
  body: [
    "I work across the stack: React.js and React Native (Expo) on the front, type-safe Node.js services with Hono and oRPC behind them, secured with JWT authentication.",
    "Lately I've been modernising legacy PHP products into maintainable TypeScript apps, and building crypto wallet and payment experiences on mobile where security and clarity matter most.",
  ],
  stats: [
    { value: 1, suffix: "+", label: "Year of experience" },
    { value: 5, suffix: "+", label: "Legacy apps migrated" },
    { value: 3, suffix: "", label: "Flagship projects" },
  ],
};

export const projects: Project[] = [
  {
    id: "legacy",
    title: "LEGACY",
    category: "Application Modernization",
    year: "2026",
    role: "Full-Stack Developer",
    description:
      "Modernised 5+ legacy PHP applications into scalable React.js and Node.js architectures, re-engineered in TypeScript for type safety and long-term maintainability.",
    details:
      "Each PHP product was rebuilt end to end: a typed Hono + oRPC backend, JWT-based authentication with protected routes, and a React.js frontend that fetches through React Query. Caching, code splitting and tighter API design cut page-load times and made the codebases far easier to change.",
    highlights: ["5+ legacy PHP apps migrated", "Type-safe APIs with Hono and oRPC", "JWT auth, caching and code splitting"],
    stack: ["React.js", "Node.js", "TypeScript", "Hono", "oRPC", "JWT", "React Query"],
    image: "/images/projects/legacy.jpg",
    imageAlt: "Isometric city with a glowing chart showing a PHP to React migration",
  },
  {
    id: "wallet",
    title: "WALLET",
    category: "Non-Custodial Crypto Wallet",
    year: "2026",
    role: "Mobile Developer",
    description:
      "A React Native (Expo) wallet for securely storing, sending, receiving and swapping digital assets across multiple blockchain networks.",
    details:
      "Built the mobile app with guided wallet creation and recovery flows, multi-chain asset management and clear transaction confirmation prompts. Wallet data is encrypted in local storage using Expo, so private keys never leave the device.",
    highlights: ["Multi-chain assets: store, send, receive, swap", "Wallet creation and recovery flows", "Encrypted local storage — keys stay on device"],
    stack: ["React Native", "Expo", "Expo Router", "TypeScript"],
    image: "/images/projects/wallet.jpg",
    imageAlt: "Crate on a glowing pedestal with lock, coin and swap icons orbiting it",
  },
  {
    id: "gateway",
    title: "GATEWAY",
    category: "Crypto Payment Gateway · Mobile App",
    year: "2026",
    role: "Mobile Developer",
    description:
      "A cross-platform React Native mobile app for a crypto payment gateway, with streamlined payment flows and real-time transaction status.",
    details:
      "Developed the cross-platform mobile app in React Native with modern UI/UX and integrated APIs for live transaction status, so customers always know where a payment stands.",
    highlights: ["Cross-platform React Native app", "Real-time transaction status", "Streamlined payment flows"],
    stack: ["React Native", "REST APIs", "Real-time status"],
    image: "/images/projects/gateway.jpg",
    imageAlt: "Orange energy vortex with a confirmed-transaction tag",
  },
];

export const skillGroups: SkillGroup[] = [
  { id: "frontend", label: "Frontend & Mobile", skills: ["React.js", "React Native", "Expo", "TypeScript", "Tailwind CSS"] },
  { id: "backend", label: "Backend", skills: ["Node.js", "Express.js", "Hono", "oRPC", "JWT"] },
  { id: "data", label: "Data", skills: ["MySQL", "PostgreSQL", "Prisma", "Drizzle"] },
  { id: "tools", label: "Tools & AI", skills: ["Git", "Docker", "Postman", "Claude Code"] },
];

export const experience: ExperienceItem[] = [
  {
    year: "NOW",
    period: "Dec 2025 – Current",
    title: "Software Developer",
    company: "Zanthium Technosoft · Rudrapur",
    description:
      "Migrating legacy PHP products to React.js and Node.js in TypeScript, building type-safe Hono + oRPC services with JWT authentication, and integrating payment gateways and RESTful APIs.",
    tags: ["React.js", "Hono", "oRPC", "JWT"],
  },
  {
    year: "2025",
    period: "Jun – Dec 2025",
    title: "Software Developer Trainee",
    company: "Zanthium Technosoft",
    description:
      "Built and maintained web apps with React.js, Node.js and Express.js, wrote reusable TypeScript, ran MySQL operations through Prisma ORM, and collaborated through Git and GitHub.",
    tags: ["React.js", "Express.js", "Prisma", "MySQL"],
  },
  {
    year: "2025+",
    period: "2025 – 2027",
    title: "Bachelor of Computer Application",
    company: "Uttarakhand Open University · Haldwani",
    description: "Pursuing a BCA alongside full-time development work.",
    tags: ["BCA", "Computer Science"],
  },
  {
    year: "2022",
    period: "2022 – 2025",
    title: "Diploma in Computer Science & Engineering",
    company: "Government Polytechnic College · Kashipur",
    description: "Graduated with honors, where the journey into software development began.",
    tags: ["Honors", "Engineering"],
  },
];

export const contact = {
  heading: ["Open to work.", "Let\u2019s connect."],
  text: "I\u2019m looking for my next role. If you\u2019re hiring or have something to build, drop me a line and let\u2019s talk.",
  cta: "LET\u2019S CONNECT",
};
