type Experience = {
  organization: string;
  role: string;
  dates: string;
  scope: string;
  internship?: boolean;
  tags?: string[];
  remote?: boolean;
};

// Dates overlap. The Faculty start date does not date the Program Head appointment.
export const experience: readonly Experience[] = [
  {
    organization: "Davao Oriental State University — Banaybanay Campus",
    role: "Faculty & IT Program Head",
    tags: ["IT education", "Academic coordination", "HCI"],
    dates: "Sep 2023–present (Faculty)",
    scope: "Teach web development, integrative programming and human-computer interaction. As IT Program Head, coordinate academic activities and prepare students for software development roles.",
  },
  {
    organization: "ArchIntel Inc.",
    remote: true,
    tags: ["WordPress", "PHP", "AWS", "REST APIs"],
    role: "PHP / WordPress Developer",
    dates: "Jul 2023–Nov 2024",
    scope: "Developed WordPress themes and PHP plugins for ArchIntel’s competitive intelligence services. Integrated REST APIs, configured AWS servers and managed website migrations.",
  },
  {
    organization: "Outrich Philippines Inc.",
    remote: true,
    tags: ["WordPress", "WooCommerce", "API integration"],
    role: "PHP / WordPress Developer",
    dates: "Jul 2022–Oct 2022",
    scope: "Built custom WordPress themes and plugins for online stores and connected those stores to external applications through the WooCommerce API.",
  },
  {
    organization: "Keystone Global Solutions Inc.",
    remote: true,
    tags: ["System integration", "Marketing apps", "Database support"],
    role: "Senior Web Developer / Integration Support",
    dates: "Nov 2021–Jul 2022",
    scope: "Maintained marketing applications and supported their integrations with other systems. Investigated data transfer problems and resolved database issues affecting those connections.",
  },
  {
    organization: "Ideahub Solutions Provider Inc.",
    tags: ["Laravel", "Nuxt / Vue.js", "WordPress", "Stripe", "Braintree"],
    role: "Senior Web Developer",
    dates: "Nov 2017–Dec 2021",
    scope: "Developed online stores with Laravel and Nuxt, built WordPress sites and integrated Stripe and Braintree into checkout flows for online payments.",
  },
  {
    organization: "Mystech Dynamics (Jrooz Review Center, Inc.)",
    role: "Web Developer",
    dates: "Nov 2015–Jul 2017",
    scope: "Created themes and plugins for the review center’s websites. Integrated Google Maps to display locations and Google Analytics to track website usage.",
  },
  {
    organization: "Puppy Software/System LLC",
    remote: true,
    role: "Web Developer",
    dates: "Jan 2014–Oct 2017",
    scope: "Built web applications with CodeIgniter and WordPress. Used Bootstrap for page layouts and jQuery to fetch and display JSON data through AJAX.",
  },
  {
    organization: "SyntaxLab",
    role: "Junior Web Developer",
    dates: "Dec 2013–May 2014",
    scope: "Wrote PHP code and MySQL queries for web applications. Implemented page layouts in HTML and CSS and added interactive features with JavaScript.",
  },
  {
    organization: "Vpora",
    remote: true,
    role: "Web Developer",
    dates: "Jul 2013–Oct 2013",
    scope: "Developed administration and member modules for a real estate platform, using PHP and CodeIgniter for application logic and MySQL for data storage.",
  },
  {
    organization: "Tranz Business Center",
    role: "IT Consultant / Web Developer",
    dates: "Jun 2013–Dec 2013",
    scope: "Advised the company on website development and built its sites with PHP and CodeIgniter, using Bootstrap for responsive layouts and MySQL for storage.",
  },
  {
    organization: "Sutherland Global Services",
    role: "On-the-job Training",
    dates: "Jun–Sep 2012",
    scope: "Completed on-the-job training at Sutherland Global Services, gaining practical experience with workplace procedures and daily operations in the business services industry.",
    internship: true,
  },
];
