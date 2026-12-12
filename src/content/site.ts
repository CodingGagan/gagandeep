// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file to make the
//  site yours — no component changes needed.
//  Anything wrapped in [brackets] is a placeholder to replace.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Gagandeep Singh",
  initials: "GS",
  role: "[Your role — e.g. Product Designer & Developer]",
  location: "[City, Country]",
  email: "[you@example.com]",
  url: "https://example.com", // used for SEO / social cards
  available: true, // shows the "open to work" badge in the hero

  headline: "I design and build digital products that feel simple.",
  intro:
    "[One or two sentences about what you do, who you do it for, and what makes your work different.]",

  about: [
    "[A short paragraph about your background — how you got started and what you focus on today.]",
    "[A second paragraph about how you work, what you care about, or what you do outside of work.]",
  ],

  stats: [
    { value: "[X]+", label: "Years of experience" },
    { value: "[X]+", label: "Projects shipped" },
    { value: "[X]", label: "Happy clients" },
  ],

  socials: [
    { label: "GitHub", href: "https://github.com/[username]" },
    { label: "LinkedIn", href: "https://linkedin.com/in/[username]" },
    { label: "X / Twitter", href: "https://x.com/[username]" },
    { label: "Dribbble", href: "https://dribbble.com/[username]" },
  ],

  skills: [
    {
      group: "Design",
      items: ["UI / UX", "Design systems", "Prototyping", "Figma", "Brand identity"],
    },
    {
      group: "Frontend",
      items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Motion"],
    },
    {
      group: "Backend & Tools",
      items: ["Node.js", "PostgreSQL", "REST / GraphQL", "Vercel", "Git"],
    },
  ],

  experience: [
    {
      role: "[Job title]",
      company: "[Company]",
      period: "[2024 — Present]",
      summary: "[What you own there and the impact you've had, in one or two lines.]",
    },
    {
      role: "[Job title]",
      company: "[Company]",
      period: "[2022 — 2024]",
      summary: "[What you did and a result you're proud of.]",
    },
    {
      role: "[Job title]",
      company: "[Company]",
      period: "[2020 — 2022]",
      summary: "[What you did and a result you're proud of.]",
    },
  ],

  projects: [
    {
      title: "[Project one]",
      category: "[Web app]",
      year: "[2026]",
      description: "[What it is, the problem it solves, and your role in it.]",
      tags: ["Next.js", "Design system"],
      href: "#",
      accent: "from-amber-400/30 to-rose-500/20",
    },
    {
      title: "[Project two]",
      category: "[Brand & website]",
      year: "[2025]",
      description: "[What it is, the problem it solves, and your role in it.]",
      tags: ["Branding", "Webflow"],
      href: "#",
      accent: "from-sky-400/30 to-indigo-500/20",
    },
    {
      title: "[Project three]",
      category: "[Mobile app]",
      year: "[2025]",
      description: "[What it is, the problem it solves, and your role in it.]",
      tags: ["React Native", "UX research"],
      href: "#",
      accent: "from-emerald-400/30 to-teal-500/20",
    },
    {
      title: "[Project four]",
      category: "[Dashboard]",
      year: "[2024]",
      description: "[What it is, the problem it solves, and your role in it.]",
      tags: ["Data viz", "TypeScript"],
      href: "#",
      accent: "from-fuchsia-400/30 to-violet-500/20",
    },
  ],
} as const;

export type Site = typeof site;
