# Jin Abijay portfolio guides

Start with the [project brief](../PROJECT_BRIEF.md) for the planned routes, development phases, and acceptance criteria. The [Codex instructions](../AGENTS.md) describe how to work in this repository.

## Reference guides

- [Design system](DESIGN_SYSTEM.md) covers brand assets, colors, typography, responsive layouts, and motion.
- [Content inventory](CONTENT_INVENTORY.md) lists career dates, project details, and facts to confirm before publication.

## Task-specific workflows

| Task | Guide |
| --- | --- |
| Build or refine layouts and interactions | [Portfolio UI](../.agents/skills/portfolio-ui/SKILL.md) |
| Update profile details, case studies, or metadata | [Portfolio content](../.agents/skills/portfolio-content/SKILL.md) |
| Check accessibility, test the site, or prepare a preview | [Portfolio release](../.agents/skills/portfolio-release/SKILL.md) |

## Check the original guides

From the project root, run `node docs/setup-portfolio-guides.mjs --dry-run` to compare the seven guides with the [installer](setup-portfolio-guides.mjs) without writing files. The installer contains a snapshot, so intentional edits will also appear as conflicts.
