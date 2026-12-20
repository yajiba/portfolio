type Project = {
  slug: string;
  category: string;
  name: string;
  summary: string;
  tools: string;
  image: string;
  imageAlt: string;
};

export type FeaturedProduct = Project & {
  challenge: string;
  approach: string;
  application: string;
  url?: `https://${string}`;
  facebook?: `https://${string}`;
};

export const featuredProducts = [
  {
    slug: "coursepilot",
    category: "Education technology · Academic operations",
    image: "/projects/coursepilot-promo.png",
    imageAlt: "CoursePilot promotional graphic showing the course scheduling interface and tools for attendance and reporting.",
    challenge: "Coordinate classes and workloads when faculty teach across campuses.",
    approach: "Check for timetable conflicts and support team teaching in one workspace.",
    application: "Used at DOrSU’s Banaybanay and Lupon campuses.",
    tools: "Next.js · TypeScript · Prisma",
    name: "CoursePilot",
    summary: "Academic scheduling and faculty workload management with AI-assisted planning.",
    url: "https://cp.apmexitsolutions.com/",
    facebook: "https://www.facebook.com/coursepilotph",
  },
  {
    slug: "matchpoint",
    category: "Sports technology · Real-time systems",
    image: "/projects/matchpoint-promo.png",
    imageAlt: "APMEX MatchPoint promotional graphic showing a pickleball court, player queue and live score on a laptop.",
    challenge: "Keep play moving as players join and leave the queue.",
    approach: "Pair ready players and rotate partners between games.",
    application: "Open Play and QuickPlay for organizers and players.",
    tools: "Next.js · TypeScript · Prisma",
    name: "APMEX MatchPoint",
    summary: "Pickleball open play with queue management, partner rotation and live scoring.",
    url: "https://mp.apmexitsolutions.com/",
    facebook: "https://www.facebook.com/profile.php?id=61597732794507",
  },
  {
    slug: "sentrix",
    category: "Computer vision · Event attendance",
    image: "/projects/sentrix-promo.png",
    imageAlt: "SENTRIX promotional graphic showing the camera kiosk and latest attendance panel.",
    challenge: "Track arrivals and departures while keeping event staff informed of security alerts.",
    approach: "Combine face recognition with anti-spoofing checks at a Raspberry Pi kiosk.",
    application: "Staff can review attendance and monitor live security alerts on a local dashboard.",
    tools: "Raspberry Pi · Flask · InsightFace · OpenCV · SQLite",
    name: "SENTRIX",
    summary: "A smart attendance system for event check-in, check-out and live security monitoring.",
  },
] as const satisfies readonly FeaturedProduct[];

export const researchProjects = [
  {
    slug: "ai-ui-ux-evaluator",
    image: "/projects/ui-ux-evaluator.png",
    imageAlt: "UI/UX Design Evaluator preview showing screenshot upload and a sample report across six usability criteria.",
    category: "Applied AI · HCI exploration",
    tools: "Python · Ollama",
    name: "AI UI/UX Evaluator",
    summary: "Which usability issues can a local vision-language model identify from a screenshot alone? This study explores that question using interface design rubrics.",
  },
] as const satisfies readonly Project[];

export const projects = [...featuredProducts, ...researchProjects] as const;
