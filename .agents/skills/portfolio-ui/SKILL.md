---
name: portfolio-ui
description: Implement or refine the Jin Abijay portfolio's frontend, component styling, responsive layouts, navigation, brand assets, visual hierarchy, animations and UI consistency.
---

# Portfolio UI workflow

1. Read docs/DESIGN_SYSTEM.md and the existing implementation closest to the requested change (globals.css, shared primitives, relevant section). If these are missing, initialize from the design reference; do not copy an unrelated template.
2. Preserve the JA mark, editorial green/ivory identity, typography, semantic tokens and component patterns. Use existing variants; centralize new semantic tokens rather than hardcoding theme values. Keep visual changes consistent across impacted routes.
3. Build with Server Components unless browser state/event handlers require a small client component. Prefer Tailwind + existing CSS variables; use Motion sparingly. Avoid UI libraries or new packages absent a demonstrated need.
4. Make the content and hierarchy the focus. Use approved portrait/product images; no stock identity photos, invented numbers, filler badges, decorative labels or unnecessary controls. Ensure every interaction works.
5. Check desktop (1440), tablet (768) and phone (360) widths for overflow, wrapping, alignment, appropriate image sizing, touch targets and accessible navigation. Check focus, keyboard, contrast, reduced motion, and no-JS visibility where applicable.
6. Consult portfolio-release for a release-wide test or visual verification workflow. Report only changes and real checks.

If the request is a small patch, inspect only relevant files and reuse established tokens; do not redesign unrelated sections.
