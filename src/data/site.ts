import { methodologyHref } from "../lib/paths";

export type NavItem = { id: string; label: string; index: string; href?: string };

export const site = {
  name: "Mohamed Ahmed Hafez",
  shortName: "Mohamed Hafez",
  monogram: "MH",
  role: "Cybersecurity Researcher",
  roles: ["Cybersecurity Researcher", "Bug Bounty Hunter", "Web Application Security"],
  location: "Cairo, Egypt",
  timezone: "Africa/Cairo",
  // Filled in with the authenticated GitHub profile.
  github: "https://github.com/Moh0f2z",
  githubHandle: "Moh0f2z",
  linkedin: "https://www.linkedin.com/in/imokay/",
  linkedinHandle: "imokay",
  // Leave empty until an address is provided — the UI adapts instead of
  // rendering a non-functional placeholder link.
  email: "",
  tagline: "Breaking assumptions. Finding weaknesses. Building better security.",
  headline: "I Find What Others Overlook.",
  summary:
    "I explore the security of modern applications through structured testing, vulnerability research, and practical security analysis.",
  /** Served from /public/images — resolved against Vite's base path. */
  profileImage: "images/profile.jpg",
  url: "",
} as const;

export const nav: NavItem[] = [
  { id: "about", label: "About", index: "01" },
  { id: "research", label: "Research", index: "02" },
  { id: "methodology", label: "Methodology", index: "03", href: methodologyHref },
  { id: "projects", label: "Projects", index: "04" },
  { id: "tools", label: "Tools", index: "05" },
  { id: "credentials", label: "Education", index: "07" },
  { id: "contact", label: "Contact", index: "11" },
];

export const heroMeta = [
  { label: "Location", value: "Cairo, Egypt" },
  { label: "Bug bounty", value: "Since August 2025" },
  { label: "Focus", value: "Web application security" },
];

export const principles = [
  {
    index: "01",
    title: "Practical over theoretical",
    body: "Understanding comes from testing real applications, not memorising payload lists.",
  },
  {
    index: "02",
    title: "Logic before payloads",
    body: "Most meaningful findings come from how an application thinks, not how it parses input.",
  },
  {
    index: "03",
    title: "Responsible disclosure",
    body: "A finding is only useful when it is reproducible, clearly explained, and reported responsibly.",
  },
  {
    index: "04",
    title: "Continuous development",
    body: "Every report — accepted or not — is a chance to sharpen method and judgement.",
  },
];

/** How the research work is actually done. */
export const researchPillars = [
  {
    index: "01",
    title: "Web application testing",
    body: "Structured testing of authentication, access control, session handling, input processing and business logic — starting from how a feature is meant to behave before looking for where it breaks.",
  },
  {
    index: "02",
    title: "Vulnerability research",
    body: "Reproducing behaviour end to end, narrowing it to a root cause, and separating a real security impact from something that is merely unusual.",
  },
  {
    index: "03",
    title: "Responsible disclosure",
    body: "Reporting privately to the affected team with clear reproduction steps and an honest impact assessment — no public disclosure before a fix is agreed.",
  },
];

/** Platform-level recognition, kept deliberately understated. */
export const recognition = [
  {
    program: "HackerOne",
    note: "recognition for accepted reports, kept deliberately understated.",
    badge: "Hall of Fame",
  },
];

export const researchAreas = [
  "Cross-Site Scripting (XSS)",
  "Server-Side Template Injection (SSTI)",
  "Broken Access Control",
  "Authentication & Authorization",
  "Cross-Site Request Forgery (CSRF)",
  "API Security",
  "Business Logic Vulnerabilities",
  "Security Misconfigurations",
];

export const methodology = [
  { title: "Reconnaissance", body: "Mapping hosts, technologies, and reachable surfaces." },
  { title: "Attack Surface Mapping", body: "Separating what is exposed from what is actually reachable." },
  { title: "Endpoint Analysis", body: "Reading parameters, roles, and state transitions." },
  { title: "Request Manipulation", body: "Testing what the client is trusted to control." },
  { title: "Vulnerability Validation", body: "Reproducing behaviour until the cause is understood." },
  { title: "Impact Assessment", body: "Judging what an issue actually allows an attacker to do." },
  { title: "Responsible Reporting", body: "Writing findings a security team can act on." },
];

export type Project = {
  index: string;
  title: string;
  subtitle?: string;
  description: string;
  focus: string[];
  status: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    index: "01",
    title: "HuntFlow",
    subtitle: "AI-Assisted Web Penetration Testing Agent",
    description:
      "An AI-assisted security testing project designed to organize web application penetration testing workflows, support vulnerability investigation, and improve the efficiency of security assessments.",
    focus: [
      "Structured penetration testing workflows",
      "AI-assisted vulnerability investigation",
      "Attack surface organization",
      "Finding validation",
      "Security reporting",
    ],
    status: "In Development",
    featured: true,
  },
  {
    index: "02",
    title: "Android Security Research",
    description:
      "An ongoing learning and research track focused on Android application security and static analysis.",
    focus: [
      "APK analysis",
      "AndroidManifest.xml inspection",
      "Exported components",
      "Deep links",
      "WebView security",
      "Authentication & authorization",
      "Sensitive data exposure",
    ],
    status: "Learning & Research",
    featured: false,
  },
  {
    index: "03",
    title: "Security Automation",
    description:
      "An area of ongoing development: AI-assisted workflows that reduce repetitive analysis and keep assessments consistent.",
    focus: ["Agentic workflows", "Recon automation", "Reporting pipelines", "AI-assisted analysis"],
    status: "Ongoing Development",
    featured: false,
  },
];

export const toolGroups = [
  {
    title: "Web Security & Testing",
    icon: "shield",
    items: ["Burp Suite"],
  },
  {
    title: "Operating Systems",
    icon: "monitor",
    items: ["Kali Linux", "Windows"],
  },
  {
    title: "Android Security",
    icon: "smartphone",
    items: ["JADX", "ADB"],
  },
  {
    title: "Development & Automation",
    icon: "code",
    items: ["Python", "JavaScript", "Git", "GitHub"],
  },
];

/** Programming and web technologies, kept separate from security tooling. */
export const programmingGroups = [
  {
    title: "Programming",
    note: "Languages",
    items: ["Python", "JavaScript", "C#"],
  },
  {
    title: "Web Technologies",
    note: "Front-end",
    items: ["HTML", "CSS", "Bootstrap", "Angular"],
  },
];

export const researchPlatforms = [
  {
    key: "hackerone",
    name: "HackerOne",
    kind: "Researcher profile",
    official: false,
    handle: "hackerone.com/mofex",
    description: "My vulnerability research profile and responsible disclosure activity.",
    href: "https://hackerone.com/mofex?type=user",
  },
  {
    key: "zerocopter",
    name: "Zerocopter",
    kind: "Official platform",
    official: true,
    handle: "zerocopter.com",
    description: "Official Zerocopter platform for coordinated vulnerability disclosure and bug bounty.",
    href: "https://www.zerocopter.com/",
  },
];

/** Organizations whose products and programs have been researched. */
export type CompanyProgram = {
  key: string;
  name: string;
  initials: string;
  status: string;
  description: string;
  href?: string;
  handle?: string;
  logo?: "elastic" | "talentlms" | "hertz";
  private?: boolean;
};

export const companies: CompanyProgram[] = [
  {
    key: "elastic",
    name: "Elastic",
    initials: "EL",
    status: "Coordinated disclosure",
    description:
      "Security research across Elastic products, with vulnerabilities identified and reported privately to the Elastic security team.",
    href: "https://www.elastic.co/",
    handle: "elastic.co",
    logo: "elastic",
  },
  {
    key: "talentlms",
    name: "TalentLMS",
    initials: "TL",
    status: "Security research",
    description:
      "Security research across TalentLMS products and learning-platform surfaces, with findings reported privately.",
    href: "https://www.talentlms.com/",
    handle: "talentlms.com",
    logo: "talentlms",
  },
  {
    key: "hertz",
    name: "Hertz",
    initials: "HZ",
    status: "Security research",
    description:
      "Security research across Hertz digital products and customer-facing services, with findings reported privately.",
    href: "https://www.hertz.com/",
    handle: "hertz.com",
    logo: "hertz",
  },
  {
    key: "roobet",
    name: "Roobet",
    initials: "RB",
    status: "Hall of Fame",
    description:
      "Security research that surfaced a 2FA-related finding, recognised by the program.",
  },
  {
    key: "zoho",
    name: "Zoho",
    initials: "ZH",
    status: "Accepted reports",
    description: "Security testing of Zoho products with accepted vulnerability reports.",
  },
  {
    key: "hubstaff",
    name: "Hubstaff",
    initials: "HS",
    status: "Accepted reports",
    description: "Security research and accepted vulnerability reports.",
  },
  {
    key: "private",
    name: "Private Programs",
    initials: "PP",
    status: "Private programs",
    description:
      "Security research conducted through private vulnerability disclosure and bug bounty programs.",
    private: true,
  },
];

export const onlineProfiles = [
  {
    key: "medium",
    name: "Medium",
    kind: "Technical writing",
    official: false,
    handle: "medium.com/@im_okey",
    description: "Articles, technical notes, and cybersecurity research write-ups.",
    href: "https://medium.com/@im_okey",
  },
  {
    key: "linkedin",
    name: "LinkedIn",
    kind: "Professional network",
    official: false,
    handle: "linkedin.com/in/imokay",
    description: "Connect with me professionally and follow my cybersecurity journey.",
    href: site.linkedin,
  },
  {
    key: "github",
    name: "GitHub",
    kind: "Development & projects",
    official: false,
    handle: "github.com/Moh0f2z",
    description: "Explore my projects, development work, and security-related repositories.",
    href: site.github,
  },
];

export const credentials = [
  { title: "eJPT v1", type: "Certification", meta: "Netriders · 2024" },
  { title: "eWPTX", type: "Certification", meta: "" },
  { title: "CompTIA Security+ SY0-601", type: "Certification", meta: "Netriders · 2024" },
  {
    title: "IBM — Penetration Testing, Incident Response & Digital Forensics",
    type: "Training",
    meta: "2024",
  },
  { title: "Mahara-Tech — Ethical Hacker", type: "Training", meta: "2024" },
  { title: "Coursera — TCP/IP", type: "Training", meta: "" },
];

/** Training finished, exam not yet taken — deliberately not presented as earned. */
export const pendingCredential = {
  title: "Certified Ethical Hacker (CEH)",
  issuer: "EC-Council",
  status: "Training completed · Exam pending",
  description: "Completed CEH training. Certification exam planned for 2026.",
  meta: "2026",
};
