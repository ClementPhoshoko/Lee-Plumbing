# Lee Plumbing Website Design Principles

Use these principles across every page and shared component. They combine established visual-design, usability, accessibility, responsive-design, and performance guidance with Lee Plumbing's brand and verified company information. They guide decisions; they are not a visual template to copy.

## 1. Start with visitor needs

- Give every page a clear job and organize its content around what visitors need to know or do.
- Make the page purpose, main information, and next step easy to identify.
- Use plain, specific language. Remove filler, repeated claims, and decorative content that does not help visitors.
- Keep established web conventions for navigation and controls unless research shows a better option for this audience.

## 2. Build a recognizable Lee Plumbing identity

- Use the supplied logo, approved photography, company language, and the established navy, blue, and neutral tokens.
- Create distinction through relevant content, authentic images, careful composition, and consistent details rather than generic template patterns.
- Do not invent reviews, ratings, project history, qualifications, service promises, or company capabilities. Mark drafts clearly and replace them with approved material before publication.
- Keep Lee Plumbing as the public-facing trading name and Netshivhazwaulu EO Holdings (Pty) Ltd as the registered legal entity where the legal name is needed.

## 3. Establish hierarchy and visual rhythm

- Use a consistent grid, alignment, type scale, spacing rhythm, and color roles. Keep their values in `src/styles/tokens.css` where practical.
- Keep vertical spacing between repeated sections deliberate. Avoid stacking large top margins and top padding on every section; use padding only for the breathing room needed inside a divider or background edge.
- Guide attention with scale, contrast, placement, and spacing. Reserve the strongest emphasis for the page heading and primary action.
- Group related content with proximity and alignment before adding lines, cards, shadows, or backgrounds.
- Use varied layouts when they support the content. Avoid repeating identical card grids, arbitrary background changes, excessive borders, glows, gradients, and ornament.
- Keep typography readable and consistent; use weight, size, and line length intentionally rather than adding typefaces without a clear role.

## 4. Make interaction predictable

- Use familiar link, button, navigation, and form behavior. Make interactive states visible and consistent.
- Provide hover, focus, active, disabled, and expanded states where they apply. Do not make essential information available only on hover.
- Keep transitions short and tied to an action or a helpful change in state. Do not animate for decoration alone.
- Respect `prefers-reduced-motion`; keep content available without animation.

## 5. Design for responsive use and accessibility

- Reflow content around its needs instead of targeting named devices. Use the rules in `docs/responsiveness.md` and test nearby widths.
- Keep all content, navigation, controls, and contact actions usable with keyboard, touch, zoom, and assistive technology.
- Use semantic HTML, descriptive link names, useful image alternatives, visible focus, and sufficient text and control contrast.
- Follow WCAG 2.2 as the accessibility reference; check its applicable criteria rather than treating visual polish as a substitute for accessibility.

## 6. Protect speed and stability

- Use appropriately sized media, lazy-load below-the-fold imagery, and reserve layout space before assets load.
- Avoid unnecessary dependencies, heavy effects, and animation that makes scrolling or interaction feel slow.
- Review real page performance and layout stability with browser tools and field metrics where available.

## Review checklist

Before approving a page or significant redesign, confirm:

- [ ] The page serves a clear visitor need and its primary action is easy to find.
- [ ] The design feels specific to Lee Plumbing through verified content, brand assets, and considered composition.
- [ ] Typography, spacing, alignment, colors, and interaction states follow the shared system.
- [ ] Components and decoration have a clear purpose; repeated generic patterns have been avoided.
- [ ] Layout works at mobile, tablet, desktop, zoomed, and intermediate widths without horizontal page overflow.
- [ ] Keyboard, touch, focus, contrast, semantic structure, and reduced-motion behavior have been reviewed.
- [ ] Images and content are approved, accurate, and do not imply unsupported claims.
- [ ] The page loads without avoidable media, animation, or layout-shift problems.

## Reference material

Use these as guidance and examples; preserve Lee Plumbing's own identity and context.

- [Nielsen Norman Group: Good Visual Design](https://www.nngroup.com/articles/good-visual-design/) — hierarchy, grid, color, and consistency.
- [Nielsen Norman Group: Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) — practical interaction and consistency checks.
- [Microsoft Fluent 2: Design Principles](https://fluent2.microsoft.design/design-principles) and [Layout](https://fluent2.microsoft.design/layout) — adaptive layouts, spacing, and grouping.
- [Material Design 3 Foundations](https://m3.material.io/foundations/) — tokens, accessibility, content design, layout, and interaction states.
- [W3C WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/) — accessibility requirements and techniques.
- [GOV.UK Design System Components](https://design-system.service.gov.uk/components/) — component usage guidance and behavior examples.
- [web.dev Core Web Vitals](https://web.dev/articles/vitals) — user-centered performance measures.

Project-specific references: `docs/website-brief.md`, `docs/responsiveness.md`, and `src/styles/tokens.css`.
