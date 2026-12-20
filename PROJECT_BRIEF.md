# Jin Abijay — Personal Portfolio | Project Brief
Version 1.0 · 20 December 2026 · Implementation specification

## 1. Product vision

Build the production portfolio for Rogene Arocha “Jin” Abijay: a software developer, university IT educator, IT Program Head and product builder based in Davao Oriental, Philippines.

**Positioning:** Over a decade of professional technology career history, combining software engineering, academic leadership and practical product innovation.
**Hero headline:** Building technology. Shaping people.
**Reference direction:** The existing private premium portfolio preview is the visual baseline: https://jin-abijay-portfolio.earnedvale17.chatgpt.site. Reimplement it with reusable production components; do not copy a generic template or another person's proprietary design.

## 2. Objectives and audience

- Present a credible, premium personal brand to employers, collaborators, institutions, clients and students.
- Make the complete career progression immediately discoverable; retain actual dates and concurrent roles.
- Show real project outcomes and technical decisions rather than an unverified feature list.
- Provide a straightforward way to contact Jin and explore live products.
- Make maintenance inexpensive: typed local content, static generation, no database or CMS for the MVP.
- Ensure responsive, accessible, keyboard-operable layouts and fast loading.

## 3. Technology decisions

| Layer | Choice |
|---|---|
| Framework | Next.js App Router (supported stable release at setup; pin resolved dependency versions) |
| Language | TypeScript, strict mode |
| Styling | Tailwind CSS, centralized CSS custom properties/design tokens |
| Motion | Motion for React, only where an interaction benefits from it; CSS for simple transitions |
| Icons | Lucide React |
| Content | Typed TypeScript records for career/profile; trusted local MDX for project case studies and future articles |
| Hosting | Vercel with a Git repository and preview deployments |
| Quality | ESLint, TypeScript check, production build; Playwright for a small set of browser smoke tests when available |

Use npm and commit package-lock.json (unless an existing repo already uses another package manager; preserve its lockfile). Use React Server Components by default; add 'use client' only at interactive boundaries. Prefer static rendering for content routes. Do not require external services, authentication, a database, a dashboard, or a contact API at launch. A mailto link is sufficient. Optional analytics and a contact form require an explicit later scope decision.

Verify framework-specific APIs against official documentation for the installed versions rather than assuming that older examples apply.

## 4. MVP information architecture

| Route | Purpose |
|---|---|
| / | Main portfolio: hero, about, work experience, selected projects, expertise, education, achievements, contact |
| /projects/[slug] | Individual case studies for CoursePilot and MatchPoint; static pages for other projects when sufficient verified content and suitable assets are available |
| /privacy | Optional only if a later analytics or form implementation requires it |

Use anchor navigation on home: About, Experience, Selected Work, Expertise, Contact. Add education/recognition and teaching information to the home page without overloading the navigation. Successful project links should lead to local case-study pages and, where a confirmed product link exists, a consistent live-product action. Handle invalid project slugs with an appropriate not-found page.

Future routes (/articles, /research, /teaching) are not part of MVP. Add after real content is ready; no empty sections or “coming soon” navigation.

## 5. Required homepage sections

1. **Header & hero:** JA monogram from the approved logo, real portrait, name, professional roles, concise intro and clear work/experience calls to action. Preserve premium composition.
2. **Career highlights:** Career since 2013, 10 substantive professional roles (excluding internship), 2 campuses utilizing CoursePilot, and 4 featured projects as applicable. Do not add overlapping employment durations into a cumulative count. Avoid hard-coded moving tenure; prefer “Since 2013.”
3. **About:** Industry-to-academia story and product development with APMEX IT Solutions.
4. **Experience:** Reverse chronological list of five recent roles, readable date/company/position and concise responsibilities; earlier six entries including internship in a compact, expandable section (open by default or clear accessible disclosure). Preserve factual dates. Show Faculty from Sep 2023 and current IT Program Head responsibility without claiming that the Program Head appointment began then.
5. **Selected work:** Four distinct products. Lead with CoursePilot and APMEX MatchPoint, then SENTRIX and AI UI/UX Evaluator. Show purpose, problem, approach, verified impact or current status, relevant tech and visuals. Avoid generic project cards for every item.
6. **Expertise:** Engineering, integrations & commerce, data & infrastructure, applied AI & human-centered design. Use qualitative descriptions and technology labels; no arbitrary progress bars or expertise percentages.
7. **Education & recognition:** BSIT, relevant awards, teaching focus and selected professional development, with accurate naming.
8. **Contact:** Visible professional contact option and verified product/profile links. Privacy-safe footer with current year. No contact form unless explicitly added.

Consult docs/CONTENT_INVENTORY.md for sourced profile details and docs/DESIGN_SYSTEM.md for visual standards. Content source files become canonical once populated and reviewed; update facts there rather than duplicating them across components and docs.

## 6. Project detail template

Every substantive case study contains:
- Product name, domain, role (only when verified), and concise problem statement.
- Who it serves and what workflow it improves.
- Key solution decisions, real capabilities and technology stack only where project-specific facts are known.
- Visual evidence: privacy-safe product imagery, descriptive alt text, attribution/illustrative labeling when appropriate.
- Known impact or application (no fabricated metrics, customer claims or testimonials).
- Link to working product when confirmed and a return to selected work.
- Responsive, readable layout with implementation decisions tailored to the project's actual story.

Research projects must distinguish experiments from results and prototypes from production systems.

## 7. Proposed folder structure

```text
/
├── AGENTS.md
├── PROJECT_BRIEF.md
├── .agents/skills/
│   ├── portfolio-ui/SKILL.md
│   ├── portfolio-content/SKILL.md
│   └── portfolio-release/SKILL.md
├── docs/
│   ├── DESIGN_SYSTEM.md
│   └── CONTENT_INVENTORY.md
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── projects/[slug]/page.tsx
│   ├── sitemap.ts
│   ├── robots.ts
│   └── not-found.tsx
├── components/
│   ├── layout/
│   ├── sections/
│   ├── projects/
│   └── ui/
├── content/
│   ├── profile.ts
│   ├── experience.ts
│   ├── projects.ts
│   └── case-studies/
├── lib/
│   ├── content.ts
│   └── metadata.ts
├── public/
│   ├── brand/
│   ├── portrait/
│   └── projects/
├── tests/
├── package.json
└── README.md
```

Adapt names to an established repo; do not create parallel folder hierarchies. Preserve one data source per domain. Keep imports narrow and shared components purposeful. Do not create placeholder files/dependencies merely to fulfill the tree.

## 8. Phased development

| Phase | Deliverables | Exit criteria |
|---|---|---|
| 1. Foundation | Next.js project, TS, Tailwind, local assets, reusable theme primitives and typed content | App runs, build/typecheck pass, design tokens centralized |
| 2. Home | Responsive header, hero, experience, selected work, expertise, academics and contact | All required facts and actions present; desktop and mobile reviewed |
| 3. Case studies | Static project routes, imagery, metadata and links | Project links work; verified facts only; invalid slug handled |
| 4. Polish & accessibility | Refined layout, restrained motion, keyboard and reduced-motion support | No clipping/overflow, functional menu, disclosures, and focus states |
| 5. Deploy | Production build, sitemap/robots, canonical domain when provided, Vercel preview | Checks pass; owner reviews privacy-safe preview, approves public domain/access |
| Future | Articles, research, teaching resources, opt-in analytics/contact form | Scope and real content explicitly approved |

Implement sequentially and stop at the requested phase or feature boundary. Avoid asking for repeated approvals on routine code changes. Do not deploy publicly, change production DNS, or publish personal information beyond the verified public-facing content without approval.

## 9. Acceptance criteria

- Layout stays consistent with the approved reference and design system across routes. Use real portrait and actual brand; no generic stock headshots.
- All home anchors, mobile navigation, details/disclosures, case study links, and contact links operate correctly.
- Responsive validation at 360, 768, and 1440 CSS px; no horizontal scroll or unintended clipping. Test narrow mobile menu and project details.
- Keyboard navigation, meaningful labels, visible focus, semantic heading structure, and prefers-reduced-motion. Target WCAG 2.2 AA contrast and accessible use; do not claim compliance without audit.
- Optimize images for their display size, set dimensions, lazy-load below the fold, avoid heavy visual effects; prioritize hero LCP.
- Site uses unique metadata, descriptive titles, Open Graph images only if available, semantic content and a correct sitemap/robots configuration for the chosen deployment.
- Automated checks: install reproducibly, lint, typecheck, production build, targeted browser smoke tests. Record actual results and explicitly note any unrun checks.
- No student records, home address, date of birth, phone, references or original private CV in public assets; confirm portfolio contact details and public-ready media before publication.
- No fabricated companies, work dates, metrics, research outcomes or award issuers.

## 10. Non-goals

A social network, personal admin dashboard, full CMS, chatbot, 3D experience, custom theme switcher, complex animation library or live database are not required for the initial production release. Add only with a concrete visitor/business need.

## 11. Starting implementation

Give Codex the project root and this request:
“Read AGENTS.md and PROJECT_BRIEF.md. Implement Phase 1 only using existing repository conventions. Use portfolio-ui where needed. Preserve the approved brand and do not add speculative features or dependencies. Run relevant checks and report changes, results, and the next phase.”
