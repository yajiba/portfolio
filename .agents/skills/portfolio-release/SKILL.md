---
name: portfolio-release
description: Validate Jin Abijay portfolio changes, run lint, TypeScript, builds and targeted browser smoke tests, inspect responsive accessibility, SEO and performance, and prepare Vercel preview or release safely.
---

# Portfolio release and QA

1. Inspect git status, package.json and lockfile. Use the established package manager. Prefer installed project checks; install only if needed, with pinned lockfile and no unrelated upgrades.
2. Choose scope: targeted checks for a small patch; full lint, typecheck, build and relevant tests for production readiness. If package scripts don't exist at initial setup, define lint, typecheck, build and a small browser-smoke script rather than claiming they passed.
3. Exercise changed visitor paths: navigation anchors, mobile menu open/close, experience disclosure, case study links and return, contact destinations, missing slug. Test 360/768/1440 CSS px in a real browser if available; check console errors and horizontal overflow. Check visible keyboard focus, reduced motion and readable contrast.
4. Confirm metadata, unique titles, canonical URL only when chosen, sitemap and robots consistent with preview/public exposure; optimized image dimensions/alt and no unnecessary JavaScript. Do not report a Lighthouse score unless measured.
5. Scan public assets and content for secrets, private CV, student names/grades/attendance, unsupported claims or broken paths. Confirm actual media rights and public contact details.
6. For deployment, create/review private Vercel preview as requested; do not publish publicly, change DNS or expose new services without approval. Do not encode secrets in client-facing variables, logs or committed files.
7. Report commands/results and explicit unverified checks; provide preview URL only after verified deployment. Fix regressions attributable to the change; do not silently alter unrelated code to satisfy checks.

A browser-unavailable or failed check is reported honestly, not replaced with a claim of visual verification.
