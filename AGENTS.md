# Jin Abijay portfolio — Codex instructions

## Contract
- Follow the requested scope; consult PROJECT_BRIEF.md for initial setup, phase boundaries or architecture changes, not for every edit.
- Build with Next.js App Router, strict TypeScript, Tailwind tokens and server components by default. Keep the current package manager/lockfile. Add client boundaries and dependencies only when needed.
- Preserve approved design, content and functioning routes. Reuse existing components, tokens, typed content and utilities; never introduce a parallel UI system.
- Project facts live in typed content; verify against docs/CONTENT_INVENTORY.md when needed. No invented roles, dates, outcomes, testimonials or private records.
- No DB, auth, CMS, external integrations, public deployment or production configuration changes unless requested.

## Load only the relevant skills
- UI, responsive layout, visual consistency, styling or animation → .agents/skills/portfolio-ui/SKILL.md
- Career/profile content, case studies, MDX, metadata or public assets → .agents/skills/portfolio-content/SKILL.md
- Build, testing, accessibility review, performance or deployment → .agents/skills/portfolio-release/SKILL.md

Skills are task-specific, not instructions to read all three. Consult multiple only when the actual task spans their concerns. Use existing code as the primary implementation reference.

## Efficient workflow
1. Inspect git status, package scripts and the smallest relevant file set. Search symbols/paths before reading large files; avoid scanning generated output, dependencies or old logs.
2. For nontrivial changes, make a short plan; identify existing component/content patterns. Patch minimally and keep the diff focused. Do not reformat unrelated files or rewrite whole pages.
3. Validate at the appropriate scope; use repo scripts. For UI changes verify visual behavior, not merely compilation. Run full lint, typecheck and build before release.
4. Report changed behavior/files, checks actually run, remaining blockers and necessary follow-up. Be concise; do not paste full unchanged files.

Never overwrite user work or secrets. Avoid repeated commands when inputs have not changed. Do not spawn subagents by default; delegate only explicitly requested, genuinely independent work. Escalate uncertain scope or irreversible actions instead of guessing.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
