# Jin Abijay portfolio

Phase 2 provides a static App Router homepage with career history, selected projects, expertise, education and contact links. See the [project brief](PROJECT_BRIEF.md) for the remaining phases and the [guide index](docs/README.md) for design and content references.

## Local development

Use Node.js 22 and npm. Run `npm ci`, then `npm run dev` and open <http://localhost:3000>.

- Edit profile, experience and project records in `content/`. Keep unconfirmed contact information out of public pages.
- Define semantic Tailwind tokens in `app/globals.css`. Shared layout and typography live in `components/`.
- Keep pages server-rendered by default. Only the responsive navigation needs client-side code.
- The logo comes from the supplied transparent PNG. The hero uses the original `docs/rogene-abijay.webp` with a top-aligned square frame. Confirm the professional email and media before public deployment.
- The promotional images for CoursePilot and MatchPoint come from `docs/1.png` and `docs/1_2.png`, respectively. The CoursePilot conflict checker image comes from the product’s public marketing assets.
- Edit the CoursePilot narrative in `content/case-studies/coursepilot.mdx`. The static page imports trusted local MDX and reuses product details from `content/projects.ts`.

## Validation

Run these commands in order. The smoke suite starts the production build on port 3127 and uses locally installed Google Chrome.

```sh
npm run lint
npm run typecheck
npm run build
npm run test:smoke
```

The tests check server-rendered content, images and horizontal overflow with JavaScript disabled. They also exercise the mobile menu, anchors and disclosures with JavaScript enabled. Screenshots for each viewport are saved in `test-results/`.
