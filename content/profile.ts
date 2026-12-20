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
  identity: "Software Developer & Educator",
  headline: ["Building technology.", "Shaping people."],
  careerStart: 2013,
  email: "rogeneabijay@gmail.com",
  github: "https://github.com/yajiba",
  company: "https://apmexitsolutions.com/",
  companyFacebook: "https://www.facebook.com/apmexph",
  introduction: "I build tools for everyday tasks and teach students how to make software of their own.",
  belief: "I believe technology is most valuable when it makes everyday work simpler, and education is most meaningful when it connects knowledge with practice.",
  story: [
    "My journey in software development began in 2013, working across web applications, e-commerce, system integrations, and business solutions. These experiences shaped how I approach problems, build software, and understand the people who use it.",
    "Today, I teach Information Technology at Davao Oriental State University while continuing to develop practical digital solutions through APMEX IT Solutions. I bring industry experience into the classroom and carry a mindset of continuous learning into every project.",
  ],
  expertise: [
    ["Software engineering", "Full-stack applications, custom CMS solutions and REST API integrations.", ["PHP", "Laravel", "CodeIgniter", "Next.js", "React", "WordPress"]],
    ["Commerce & integrations", "Payment systems, e-commerce workflows and connected business applications.", ["WooCommerce", "Stripe", "Braintree", "REST APIs"]],
    ["Data & infrastructure", "Relational database design, cloud deployment, migrations and version control.", ["MySQL", "PostgreSQL", "AWS", "Git", "Vercel"]],
    ["Applied AI & human-centered design", "Local model experimentation, computer vision, usability evaluation and automation.", ["Ollama", "Python", "InsightFace", "HCI"]],
  ],
  education: {
    degrees: [
      {
        degree: "Master in Information Technology (MIT)",
        institution: "University of the Immaculate Conception",
        url: "https://www.uic.edu.ph/",
        location: "Davao City, Philippines",
        status: "In Progress",
      },
      {
        degree: "Bachelor of Science in Information Technology",
        institution: "East West Colleges",
        location: "Banaybanay, Davao Oriental",
        year: "2012–2013",
      },
    ],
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
        date: "2024-12", hours: 32, featured: true,
      },
      {
        title: "Instructional Management & Education 4.0",
        date: "2024-11", hours: 8, featured: true,
      },
      {
        title: "CHED RankEd — Quality Assurance & Lifelong Learning",
        shortTitle: "CHED RankEd: Quality Assurance & Lifelong Learning",
        date: "2024-11", hours: 8, featured: true,
      },
      {
        title: "3rd International Biodiversity Conference (SMARTER)",
        shortTitle: "3rd SMARTER Biodiversity Conference",
        date: "2024-10", hours: 8, featured: false,
      },
      {
        title: "Cybersecurity Awareness & Data Privacy Orientation",
        shortTitle: "Cybersecurity Awareness & Data Privacy",
        date: "2024-10", hours: 8, featured: false,
      },
      {
        title: "Banaybanay Extension Program (BILS)",
        date: "2023-11", hours: 16, featured: false,
      },
      {
        title: "Google DevFest 2023",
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
      description: "Contributed insights to an industry consultation focused on fish culture, fish processing, and smart facility innovation.",
    },
    {
      title: "Municipality of San Isidro, Davao Oriental",
      date: "2023-07-27",
      type: "Government Consultancy",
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
