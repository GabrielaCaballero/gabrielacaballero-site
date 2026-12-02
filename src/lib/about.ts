// Home page copy. "What drives me" is distilled from Gabriela's Ikigai:
// her power zones (research & synthesis, explaining technical concepts,
// solving ambiguous problems with human impact) and the missions she
// named (education as freedom, AI that benefits everyone, cultural bridges).

export const DRIVERS = [
  {
    icon: "✅",
    title: "Trust is a product feature",
    body: "An AI answer is only as good as what it's grounded in and how you know it's right. I work on retrieval and evals, and on the moment someone decides whether to believe the model.",
  },
  {
    icon: "🌍",
    title: "AI for everyone, not just experts",
    body: "I care about products, and explanations, that let non-technical people get the same value from AI as the most technical ones.",
  },
  {
    icon: "🛠️",
    title: "Build it to understand it",
    body: "I prototype with the models I work on: Linguina's answer checker, my own Claude agents, eval sets I label myself. It's how I find where models break before users do.",
  },
];

// Shown under the hero. "Show, don't tell" for adaptability: the cities and
// product areas carry the point instead of adjectives like "flexible".
export const RED_THREAD =
  "My job, in every team so far: figure out the messy problem, explain it so everyone agrees, then ship.";

// "My path" — the short origin story, in Gabriela's voice. Keep it brief and
// public-safe (no family details beyond what's here).
export const STORY = [
  "I grew up in Argentina, far from where technology was being invented, and I wanted to be part of it. I studied systems engineering, taught coding to high school girls with Girls Who Code, and in my first job I quickly went on to lead the engineering team building software for Disney Parks.",
  "I wanted to understand why some products change how people live, so I applied for a Fulbright (1 of 10 chosen out of 500) and went to NYU to study technology and innovation. From there, I joined Google's APM program.",
  "Since then I've shipped across four teams and been promoted twice. I try to hold the door open behind me: I mentor APMs, lead the women PM community at Google Zurich, and went back to my university in Argentina to judge the final engineering projects.",
];

export const NOW = [
  { label: "Building", text: "Retrieval and context for AI at Google, in Zurich, and Linguina on the side." },
  { label: "Learning", text: "How people learn: Dehaene's learning science, applied to AI and to Linguina." },
  { label: "Writing", text: "On Substack, about AI, product and expat life." },
  { label: "Mentoring", text: "Aspiring PMs, women in tech, and high school girls with Girls Who Code." },
];

// Favorite authors and the books of theirs that shaped her thinking.
export const BOOKSHELF = [
  { title: "How We Learn", author: "Stanislas Dehaene", why: "The science behind Linguina." },
  { title: "The Book of Why", author: "Judea Pearl", why: "Cause and effect, for people and for AI." },
];
