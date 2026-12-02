// Things Gabriela has built outside her day job. Shown on /portfolio.
// Order matters: AI work first. Projects with `secondary: true` render in the
// compact "Also built" section. Only link repos that are public on GitHub.

export type Project = {
  id: string;
  name: string;
  year: string;
  status: "Live" | "In progress" | "Private";
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  image?: { src: string; alt: string; fit?: "cover" | "contain" };
  // Shown instead of an image when there's nothing public to screenshot.
  emoji?: string;
  links: { label: string; url: string }[];
  secondary?: boolean;
};

const GITHUB = "https://github.com/GabrielaCaballero";

export const PROJECTS: Project[] = [
  {
    id: "linguina",
    name: "Linguina",
    year: "2026",
    status: "Live",
    tagline: "Learn Italian and German in 15 minutes a day, built on how the brain actually learns.",
    description:
      "A phone-first language app designed around learning science instead of streaks: Dehaene's four pillars of learning and Nation's four strands. No hearts, no guilt — just short, focused sessions that stick.",
    highlights: [
      "Guess-first pretests, then spaced recall scheduled with FSRS (\"tomorrow\" means after you've slept).",
      "Confidence ratings on every answer, so progress exposes the fluency illusion.",
      "Claude as a guardrailed second opinion: a rules-based checker grades every answer first (kind to accents and typos, strict on grammar); only answers it doesn't accept go to Claude, which can raise a grade by one step at most, must quote the learner's exact words, and leaves the grade alone when it's unsure.",
      "One-command eval scoreboard: 300+ hand-labelled answer-checking cases, plus guardrail tests and end-to-end user journeys. The bar: 99% overall, 95% in every category and zero open P0/P1 bugs.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Claude API", "Vercel"],
    image: { src: "/projects/linguina.webp", alt: "Three Linguina screens: picking a daily goal, the welcome screen, and a correct answer" },
    links: [
      { label: "Try it", url: "https://linguina.app" },
      { label: "Code", url: `${GITHUB}/linguaapp` },
    ],
  },
  {
    id: "ai-recap",
    name: "AI Evening Recap",
    year: "2026",
    status: "Private",
    tagline: "A personal agent that reads my newsletters so I don't have to.",
    description:
      "Every evening, a scheduled Claude agent reads my AI newsletters, scans the web for industry news, and emails me a plain-English recap.",
    highlights: [
      "Sections for AI products, retrieval & data, infrastructure, and the world beyond AI.",
      "A rotating \"jargon decoder\" that explains one technical term in plain language each day.",
      "Reply \"delete\" and it cleans up the newsletters it already summarized.",
    ],
    stack: ["Claude", "Gmail", "Web search", "Scheduled tasks"],
    emoji: "📬",
    links: [],
  },
  {
    id: "gabrielacaballero",
    name: "gabrielacaballero.com",
    year: "2026",
    status: "Live",
    tagline: "This site — rebuilt to be readable by people, search engines and AI assistants.",
    description:
      "Moved my personal site off a no-code builder to a lean static Next.js site: every page is pre-rendered HTML, so Google and AI assistants can actually read it.",
    highlights: [
      "Readable by AI assistants: an llms.txt summary, schema.org Person structured data and a sitemap.",
      "Photos cut from ~20 MB to ~1.3 MB, with only a handful of dependencies.",
      "A touch-friendly \"Enter latent space\" mini-game where you pretend to train an ML model.",
    ],
    stack: ["Next.js", "Tailwind CSS", "Vercel"],
    image: { src: "/projects/gabrielacaballero.webp", alt: "Home page of gabrielacaballero.com", fit: "contain" },
    links: [{ label: "Code", url: `${GITHUB}/gabrielacaballero-site` }],
  },
  {
    id: "empanadas-bochas",
    name: "Empanadas Bochas",
    year: "2026",
    status: "Live",
    tagline: "Online shop for a homemade Argentine empanada business in New York.",
    description:
      "Took a small business that only lived on Instagram to a real storefront: browse the menu, see this week's pop-ups at NYC breweries, and order without the owner touching code.",
    highlights: [
      "Menu and checkout powered by the business's existing Square catalog and payments.",
      "Delivery requests and order emails, with a free-delivery nudge right after the ZIP code.",
      "Written as a PRD first, then built collaboratively on GitHub instead of a no-code builder.",
    ],
    stack: ["Next.js", "Tailwind CSS", "Square API", "Resend", "Vercel"],
    image: { src: "/projects/empanadas-bochas.webp", alt: "Empanadas Bochas home page: a box of empanadas under the headline 'Empanadas made the way abuela taught us'" },
    secondary: true,
    links: [
      { label: "Visit", url: "https://empanadasbochas.com" },
      { label: "Code", url: `${GITHUB}/empanadas-bochas-website` },
    ],
  },
  {
    id: "reformas-montero",
    name: "Reformas Montero",
    year: "2026",
    status: "Live",
    tagline: "Website for a home renovation business in Barcelona.",
    description:
      "A fast, mobile-first site in Spanish that shows the work: services, before-and-after photos, and an easy way to ask for a quote.",
    highlights: [
      "Before/after gallery that makes the quality of the work obvious at a glance.",
      "Hand-written HTML, CSS and JavaScript: no framework, loads instantly on a phone.",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    image: { src: "/projects/reformas-montero.webp", alt: "Before and after of a building facade renovation" },
    secondary: true,
    links: [
      { label: "Visit", url: "https://www.reformasmonterobcn.com/" },
      { label: "Code", url: `${GITHUB}/reparaciones-montero-website` },
    ],
  },
  {
    id: "property-system",
    name: "Property management system",
    year: "2026",
    status: "Private",
    tagline: "Rental and accounting software for a family real-estate business in Argentina.",
    description:
      "Replaced spreadsheets with a small multi-user system for managing rental contracts, collections and accounting, usable by the whole office over the local network.",
    highlights: [
      "Contracts, tenants, payments and cash flow in one place, with an audit log.",
      "Imports the business's historical spreadsheets; v2 splits into an API and a React front end.",
    ],
    stack: ["Node.js", "Express", "SQLite", "React", "Vite"],
    emoji: "🏠",
    secondary: true,
    links: [],
  },
];
