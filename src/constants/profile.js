import {
  Atom,
  BriefcaseBusiness,
  Code2,
  Database,
  Figma,
  Github,
  Globe2,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Rocket,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap
} from "lucide-react";

export const profile = {
  name: "Mohamed Amhzoune",
  greeting: "Hi, I am Mohamed",
  roles: ["Frontend Developer", "React UI Engineer", "Motion-focused Builder"],
  location: "Morocco",
  email: "mohamedamhzoune7@gmail.com",
  phone: "0702118449",
  linkedin: "https://linkedin.com/in/mohamed-amhzoune-dev",
  github: "https://github.com/mohamedamhzoune00-coder/AutoElite",
  portfolio: "https://mohamed-amhzoune.dev/",
  summary:
    "Junior frontend developer crafting fast, accessible, recruiter-ready web experiences with React, clean component systems, and polished interaction design.",
  cvUrl: "assets/Mohamed-Amhzoune-CV.pdf"
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" }
];

export const socials = [
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail }
];

export const stats = [
  { label: "Projects", value: 12, suffix: "+", icon: BriefcaseBusiness },
  { label: "Technologies", value: 18, suffix: "+", icon: Layers3 },
  { label: "Learning Journey", value: 2, suffix: " yrs", icon: Rocket }
];

export const skills = [
  { name: "React", category: "Frontend", level: 84, icon: Atom },
  { name: "JavaScript", category: "Language", level: 86, icon: Code2 },
  { name: "TypeScript", category: "Language", level: 72, icon: Terminal },
  { name: "HTML5", category: "Markup", level: 92, icon: Globe2 },
  { name: "CSS / Tailwind", category: "Styling", level: 88, icon: Sparkles },
  { name: "Framer Motion", category: "Animation", level: 76, icon: Zap },
  { name: "UI / UX Systems", category: "Design", level: 74, icon: Figma },
  { name: "REST APIs", category: "Integration", level: 78, icon: Database },
  { name: "Accessibility", category: "Quality", level: 80, icon: ShieldCheck }
];

export const projects = [
  {
    title: "SaaS Analytics Dashboard",
    description:
      "A polished operations dashboard with KPI cards, responsive data layouts, command-style navigation, and smooth state transitions.",
    stack: ["React", "TypeScript", "Charts", "Framer Motion"],
    features: ["Responsive metrics", "Filterable tables", "Accessible components"],
    status: "Featured",
    live: "#",
    github: "https://github.com/mohamedamhzoune00-coder/AutoElite",
    visual: "dashboard"
  },
  {
    title: "Developer Portfolio System",
    description:
      "A premium personal brand site built around motion, recruiter scanning, structured SEO, and reusable design primitives.",
    stack: ["React", "Motion", "SEO", "CSS"],
    features: ["Dynamic sections", "Structured data", "Contact workflow"],
    status: "In progress",
    live: "#",
    github: "https://github.com/mohamedamhzoune00-coder/AutoElite",
    visual: "portfolio"
  },
  {
    title: "Task Flow Workspace",
    description:
      "A focused productivity interface inspired by modern issue trackers, with keyboard-friendly flows and tidy interaction states.",
    stack: ["React", "LocalStorage", "UX", "A11y"],
    features: ["Kanban layout", "Priority badges", "Persistent state"],
    status: "Prototype",
    live: "#",
    github: "https://github.com/mohamedamhzoune00-coder/AutoElite",
    visual: "workspace"
  }
];

export const contactMethods = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "Phone", value: profile.phone, href: `tel:${profile.phone}`, icon: Phone },
  { label: "LinkedIn", value: "mohamed-amhzoune-dev", href: profile.linkedin, icon: Linkedin },
  { label: "GitHub", value: "mohamedamhzoune00-coder/AutoElite", href: profile.github, icon: Github },
  { label: "Portfolio", value: "This website", href: profile.portfolio, icon: Globe2 },
  { label: "Location", value: profile.location, href: "#contact", icon: MapPin }
];
