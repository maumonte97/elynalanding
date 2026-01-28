# Copilot Instructions — Frontend Architecture


## Layout Rules
- DO NOT create separate mobile and desktop component trees.
- Use a single markup and CSS Modules for responsive layout.
- Mobile-first layout.
- Desktop changes only via CSS:
@media (min-width: 1024px)


## Breakpoints
- useIsDesktop() ONLY for behavior changes:
- carousel
- slider
- asset swapping
- NEVER for spacing or layout.


## Reusable Primitives
- Section: padding + background
- Container: max-width + horizontal padding
- Title + Paragraph typography
- Card grids:
- mobile: 1 column
- desktop: 2 columns


## Goal
Maintainable, scalable landing without JSX ternary hell.


IMPORTANT: Mechanical refactor only.
- DO NOT change any numeric values (px/rem/%), colors, shadows, border radius, or spacing.
- Keep the rendered UI pixel-identical on mobile.
- Do not "simplify" or "improve" styling.
- Only move inline styles into CSS Modules with the exact same values.
- If a value cannot be moved 1:1, leave it inline and add a TODO comment.