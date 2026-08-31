# Crumb & Co. Development Rules

## Product direction

- Build an original premium artisan patisserie experience. Do not produce a generic AI landing page or a low-cost cafe template aesthetic.
- Treat the named reference sites as high-level inspiration only. Never copy their layout, section composition, copy, imagery, logo, or brand elements.
- Make visual and brand decisions from the future `DESIGN.md`. If it does not yet exist, do not invent a final design system prematurely.
- Favor a warm, timeless, editorial, handcrafted character over SaaS patterns, glassmorphism, neon, heavy gradients, repetitive card grids, or decorative icon boxes.
- Photography will be a primary storytelling element, but add product imagery only when the relevant design phase begins.

## Layout and responsive behavior

- Design every component mobile-first and make its responsive behavior part of the initial implementation, not a later patch.
- Verify layouts at 375, 430, 768, 1024, 1440, and 1920 pixel widths.
- Let section height follow its content by default. Do not add `min-h-screen`, `100vh`, or viewport-bottom alignment without a clear product reason.
- Use whitespace intentionally. Avoid oversized empty areas, narrow desktop content islands, and unfinished-looking wide-screen layouts.
- Vary section composition when the content calls for it; do not force every section into the same grid or card pattern.

## Components and dependencies

- Prefer reusable, focused components without premature abstraction or deeply generic APIs.
- Keep shared primitives in `src/components/ui`, cross-cutting elements in `src/components/common`, and structural elements in `src/components/layout`.
- Do not introduce a UI component library or template package. In particular, do not use shadcn/ui, Material UI, Bootstrap, or Chakra.
- Add dependencies only when they provide clear value and cannot be implemented cleanly with the existing stack.
- Use Framer Motion sparingly for subtle reveals, small staggers, navigation transitions, and restrained hover details. Honor `prefers-reduced-motion`.

## Code quality

- Use semantic HTML, accessible names, visible keyboard focus, appropriate alternative text, and keyboard/touch-friendly interactions.
- Keep content/data separate from presentation when it improves clarity; avoid abstraction that makes editing harder.
- Preserve a successful production build after each completed section or meaningful feature.
- Remove unused code, assets, imports, and styles as the project evolves.
- Do not implement a homepage section until the current task explicitly requests it.
