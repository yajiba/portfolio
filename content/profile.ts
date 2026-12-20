export type TrainingActivity = {
  title: string;
  shortTitle?: string;
  date: string;
  endDate?: string;
  organizer?: string;
  delivery?: string;
  hours: number | null;
  featured: boolean;
};

export const profile = {
  name: "Jin Abijay",
  fullName: "Rogene Arocha Abijay",
  location: "Davao Oriental, Philippines",
  roles: ["Software developer", "University IT educator", "IT Program Head", "Product builder"],
  headline: ["Building technology.", "Shaping people."],
  careerStart: 2013,
  email: "rogeneabijay@gmail.com",
  github: "https://github.com/yajiba",
  company: "https://apmexitsolutions.com/",
  introduction: "software developer, university educator, IT Program Head, and builder of digital products that solve real problems.",
  story: [
    "I started in web development in 2013, building websites and connecting online stores to payment and marketing systems. Much of that work came down to understanding what happened between one person’s task and the next.",
    "Today I teach IT at Davao Oriental State University’s Banaybanay Campus and serve as IT Program Head. With APMEX IT Solutions, I build products around everyday coordination problems, from sharing faculty across campuses to rotating players on a pickleball court.",
  ],
  expertise: [
    ["Software engineering", "Full-stack applications, custom CMS solutions and REST API integrations.", ["PHP", "Laravel", "CodeIgniter", "Next.js", "React", "WordPress"]],
    ["Commerce & integrations", "Payment systems, e-commerce workflows and connected business applications.", ["WooCommerce", "Stripe", "Braintree", "REST APIs"]],
    ["Data & infrastructure", "Relational database design, cloud deployment, migrations and version control.", ["MySQL", "PostgreSQL", "AWS", "Git", "Vercel"]],
    ["Applied AI & human-centered design", "Local model experimentation, computer vision, usability evaluation and automation.", ["Ollama", "Python", "InsightFace", "HCI"]],
  ],
  education: {
    degree: "Bachelor of Science in Information Technology",
    institution: "East West Colleges",
    location: "Banaybanay, Davao Oriental",
    year: "2012–2013",
    leadership: "Connecting industry experience with IT education, academic program leadership, and practical software development.",
    // Retained for the CV only.
    awards: [
      ["Web Developer of the Year", ""],
      ["Best Capstone Project of the Year", "Web-based library management system · Main programmer"],
      ["Most Improved Student of the Year", ""],
      ["With Honor", ""],
      ["PSITS Programming Contest", "Active participation · 2013"],
    ],
    development: [
      {
        title: "Introduction to Data Science with R Training",
        organizer: "UPV Satellite SERDAC",
        delivery: "Online via Zoom",
        date: "2026-10-27",
        endDate: "2026-10-29",
        hours: null,
        featured: true,
      },
      {
        title: "Project CLICK Digital Literacy Training",
        shortTitle: "Project CLICK Digital Literacy",
        date: "2024-12", hours: 32, featured: true,
      },
      {
        title: "Instructional Management & Education 4.0",
        date: "2024-11", hours: 8, featured: true,
      },
      {
        title: "CHED RankEd — Quality Assurance & Lifelong Learning",
        shortTitle: "CHED RankEd — Quality Assurance",
        date: "2024-11", hours: 8, featured: true,
      },
      {
        title: "International Biodiversity Conference (SMARTER)",
        shortTitle: "SMARTER Biodiversity Conference",
        date: "2024-10", hours: 8, featured: false,
      },
      {
        title: "Cybersecurity Awareness & Data Privacy Orientation",
        shortTitle: "Cybersecurity Awareness & Data Privacy",
        date: "2024-10", hours: 8, featured: true,
      },
      {
        title: "Banaybanay Extension Program (BILS)",
        date: "2023-11", hours: 16, featured: false,
      },
      {
        title: "Google DevFest 2023",
        shortTitle: "Google DevFest (2023)",
        date: "2023-11", hours: 8, featured: false,
      },
      {
        title: "Numbers and Text: Qualitative & Quantitative Data Analysis",
        shortTitle: "Qualitative & Quantitative Data Analysis",
        date: "2023-05", hours: 8, featured: false,
      },
    ] satisfies TrainingActivity[],
  },
  engagements: [
    {
      title: "SIPTVETS Innovation Center",
      date: "2024-05-03",
      type: "Industry Consultation",
      focus: "Fish Culture and Fish Processing with Smart Facility",
      description: "Contributed insights to an industry consultation focused on smart facilities and technological innovation in fisheries.",
    },
    {
      title: "Municipal Website Development",
      organization: "Municipality of San Isidro, Davao Oriental",
      date: "2023-07-27",
      type: "Project Consultancy",
      description: "Successfully completed a short-term consultancy engagement and municipal website development project.",
    },
  ],
  teaching: [
    "Human-Computer Interaction",
    "web development",
    "platform technologies",
    "integrative programming",
    "software development fundamentals",
  ],
} as const;
