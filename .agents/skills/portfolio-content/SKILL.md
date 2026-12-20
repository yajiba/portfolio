---
name: portfolio-content
description: Add or update verified portfolio profile data, employment experience, education, achievements, project case studies, research, trusted local MDX, contact links, or page metadata without fabricating claims or exposing private information.
---

# Portfolio content workflow

1. Locate typed source records in content/ and existing MDX schemas/templates. Read docs/CONTENT_INVENTORY.md only when verifying seed facts, dates, project claims or contact details; read PROJECT_BRIEF.md for a new route or scope decision.
2. Change the canonical record or article instead of duplicating facts in JSX. Keep types strict, IDs/slugs stable and paths safe; use locally authored trusted MDX only. Don't execute user-supplied runtime MDX or external scripts.
3. Preserve actual overlapping employment dates and distinguish the Faculty start date from the current Program Head title. Avoid unverified skill percentages, statistics, clients, outcomes, testimonials and research conclusions.
4. For case studies: problem → audience/workflow → implementation decisions → evidenced impact/status → relevant stack → approved visuals → verified live link. Clearly distinguish shipped features, roadmap, experiment and illustration. Skip unsupported claims.
5. Protect privacy: no private CV original, student records, phone/home address, birth date or reference contact information in public files. Confirm public-ready imagery and professional contact links.
6. Update route metadata/slug registry and sitemap only as relevant; ensure no empty route or broken CTA. Check targeted page rendering and content accuracy. If facts conflict, ask rather than guess.

Use portfolio-ui only for layout changes and portfolio-release when release-level validation is requested.
