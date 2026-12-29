export type Project = {
  slug: string;
  id: string;
  title: string;
  type: string;
  year: string;
  role: string;
  timeline: string;
  tools: string;
  summary: string;
  image?: string;
};

// Shown in this order on Home and Work. "Next project" follows it too.
// Still to come, second in the list: Elite Z Max.
export const projects: Project[] = [
  {
    slug: "all-experience",
    id: "01",
    title: "All Experience",
    type: "Agency / Brand + Website",
    year: "2026",
    role: "Founder, brand and website designer",
    timeline: "",
    tools: "Figma, Astro, TypeScript, Claude",
    summary:
      "ALLXPR is my design agency. This is how its name, look and website were made.",
    image: "/work/all-experience/x-wide.webp",
  },
  {
    slug: "goalguide",
    id: "02",
    title: "GoalGuide",
    type: "Mobile App / UX/UI Design",
    year: "2024 · redesigned 2026",
    role: "UX/UI Designer (solo)",
    timeline: "8 weeks",
    tools: "Figma",
    summary:
      "A savings app that turns “I want to save for something” into a plan that runs itself, told as one journey from the first tap to a goal reached.",
    image: "/work/goalguide/cover.png",
  },
  {
    slug: "elysian",
    id: "03",
    title: "Elysian",
    type: "E-commerce / UX/UI + Development",
    year: "2026",
    role: "UX/UI Designer & Front-end Builder",
    timeline: "",
    tools: "Framer, Next.js, TypeScript, Tailwind CSS, Motion, Shopify Storefront API",
    summary:
      "A concept online store for a home fragrance brand that sold through Instagram DMs, designed and built from first sketch to a site scoring 97 and 96 on mobile PageSpeed.",
    image: "/work/elysian/hero.png",
  },
];
