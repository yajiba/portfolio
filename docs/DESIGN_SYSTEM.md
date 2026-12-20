# Portfolio design system — approved visual direction

Reference: the private premium preview https://jin-abijay-portfolio.earnedvale17.chatgpt.site. Prioritize the actual site's visual language, not a generic web-template style.

## Brand
- Name: Jin Abijay (display); Rogene A. Abijay (formal).
- Signature headline: Building technology. Shaping people.
- Approved JA interlocking logo: use the supplied transparent PNG, “Jin Abijay Interlocking J-A Monogram Logo.png”. Place in public/brand/; produce optimized favicon/mark variants as necessary with a transparent or appropriately contrasting background. Do not redraw or recolor the approved logo without instruction. A future verified SVG or white variant can replace the raster if approved.
- Use the owner's supplied portrait; do not invent a person. Obtain higher-resolution portrait for production when available.
- Premium editorial identity: confident, understated, architecture-inspired, sophisticated forest green and ivory. NOT a neon gamer style, generic gradient SaaS layout, excessive bento cards, stock coding photography, faux glass panels, glowing badges, or ornamental code windows.

## Tokens (single source: app/globals.css/Tailwind)
| Semantic role | Initial value |
|---|---|
| canvas | #F7F8F4 |
| surface | #FFFFFF |
| muted surface | #EEF1EB |
| text | #18251E |
| muted text | #59655D |
| border | #DCE2D9 |
| accent / active links | #42653B |
| brand accent | #73944F |
| dark section | #17251E |
| dark card | #203127 |
| dark text | #EFF3EA |
| dark muted text | #B7C6B8 |
| dark accent | #C4EC92 |

Verify contrast for every new combination. Brand accent is for emphasis/decoration, not small text when contrast is insufficient. Use semantic CSS variables; no per-component hardcoded palette. Dark portfolio sections are a deliberate composition, not an MVP light/dark theme toggle.

## Typography, layout and spacing
- Use a refined contemporary sans-serif for body and primary display, with an editorial italic serif for selected emphasis. Prefer locally served Next font assets if available; provide resilient fallbacks. Avoid additional font families.
- Body 16–18px equivalent, secondary metadata >=13px, important controls/labels >=14px. Use fluid heading sizes, reasonable line lengths and actual readable contrast; avoid microtext.
- Container max ~1200px, fluid horizontal padding (18px on small phones, 32px tablet, 50px wide desktop). Section padding ~60px mobile to 94px desktop. Use a coherent 4/8px spacing scale.
- Keep header navigation simple. On mobile, use accessible disclosure/menu, large touch targets, close after navigation and Escape where applicable.
- Hero: editorial type composition on left, portrait on right; stack naturally on mobile. Large headings should wrap intentionally.
- Experience: readable company, role, dates and responsibilities; thin rules, aligned metadata, no need for a card per job. Older roles can use compact grid/disclosure; retain all entries.
- Projects: dark section; large product imagery with narrative, varied layouts, clearly labeled evidence. Use 2 prominent case studies; secondary compact projects remain distinct. Avoid four identical cards. Keep image aspect ratio intact and reserve media space.
- Button styles: one primary solid dark/green action, secondary outlined action, understated textual links. Consistent hover/focus/disabled states. Prefer labels that state the action.
- Restrained 4–8px radii in editorial panels; shadows only when visually meaningful. No default component-library skin.
- Keep whitespace intentional. Remove duplicate headings, decorative numbering, filler badges and unsupported metrics.

## Motion and accessibility
- Prefer CSS transitions for hover/focus. Use Motion only for meaningful content transitions, with subtle opacity or <=12px translation and ~150–350ms duration. No scroll hijacking, perpetual animation or autoplay video.
- Honor prefers-reduced-motion and ensure content is visible without JavaScript/animations.
- Use semantic HTML, correctly ordered headings, focus-visible, alt text, accessible names, landmarks and touch targets around 44px for primary interactive controls.
- Check layouts at 360/768/1440px, plus intermediate widths for text wrapping. No accidental sideways scroll, overlaps, hidden CTAs or clipped images.
- Match the existing page's typography, spacing, palette and component patterns when adding any feature. If a redesign is requested, change the design tokens/components coherently, not one page at a time.
