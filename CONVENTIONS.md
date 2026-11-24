# Plumbago conventions

Plumbago is the Graphite design system as copy-in React components: Base UI for behavior, Tailwind v4 for style, a `plumbago` CLI that copies source into projects.

## Hard rules
- **No code comments and no doc strings, in any file.** Names and structure explain the code. `tests/registry.test.ts` fails on comments in registry files.
- Look and behavior come from Graphite. Read these before writing a component:
  - `/Users/olger/Desktop/Projects/design/components.md` (component specs)
  - `/Users/olger/Desktop/Projects/design/motion.md` (springs, gestures, reduced motion)
  - `/Users/olger/Desktop/Projects/design/foundations.md` (color, type, icons, accessibility)
  - Working HTML references: `/Users/olger/Desktop/Projects/design/examples/showcase.html`, `examples/selectors.html`, `examples/motion.html`
- Behavior and accessibility come from Base UI (`@base-ui/react`). Its docs ship in `node_modules/@base-ui/react/docs/react/` (components/*.md, handbook/animation.md, styling.md). Treat them as the source of truth for the API.
- Never import with a relative path inside `registry/`. Use `@plumbago/lib/cn` and `@plumbago/ui/<name>`; the CLI rewrites these for each project.
- Only import npm packages that are pinned in the root `package.json`.

## Files for a component named `thing`
- `registry/ui/thing.tsx` the component. Named exports only, no default export.
- `registry/ui/thing.json` `{ "title": "Thing", "description": "One sentence, Graphite voice." }`
- `apps/docs/src/demos/thing.tsx` default-exported demo plus `export const order = <number>` for its place in the sidebar. Use `Stage` / `Stages` from `../site/stage.tsx`. Show realistic content (a restaurant/menu app, a tasks app), on the page and inside an island, every state worth seeing.

## Component style
- Merge classes with `cn(...)`. Accept `className?: string` (string only) and pass it last.
- Add `data-slot="thing"` (and `data-slot="thing-part"` on parts) on the root element.
- Wrap Base UI parts and keep their props; export small named parts (`ThingRoot`, `ThingItem`) when the component is compound, or one simple component when it isn't.
- Tokens are Tailwind utilities: colors `bg-bg bg-surface bg-press bg-track text-ink text-ink-2 text-ink-3 text-on-ink bg-ink border-line ring-ring` plus `accent success warning danger` and their `-tint`, categories `cat-<slate|sage|sand|clay|rose|lilac>` with `-tint` and `-text`; context fills `bg-fill-secondary` (secondary button/chip) and `bg-fill-field` (inputs) that switch automatically inside `on-surface` containers; type `text-caption text-footnote text-body text-headline text-title2 text-title1 text-stat`; radius `rounded-sm (8) rounded-md (14) rounded-lg (22) rounded-xl (34) rounded-full`; `shadow-float`; `bg-scrim`.
- Motion: `ease-spring duration-spring` (also `-fast`, `-slow`), `ease-out ease-in duration-fast duration-base`, `active:scale-press`. Animations: `animate-pop-in animate-menu-in animate-fade-out animate-sheet-in animate-dialog-in animate-toast-in animate-skeleton animate-spin-turn`. Prefer Base UI's `data-starting-style` / `data-ending-style` transitions so motion can be interrupted. Animate only transform, opacity, filter. Reduced motion is handled globally in the theme; never add looping motion to things that aren't loading.
- States through Base UI data attributes (`data-disabled`, `data-checked`, `data-highlighted`, `data-open`, `data-popup-open`, `data-pressed`).
- Popups: `rounded-md bg-surface p-1.5 shadow-float`, origin `var(--transform-origin)`, open with a spring scale 0.96 → 1 + fade, close with a fast fade.
- Touch targets reach 44px (use an invisible `after:` hit area when the visual is smaller).
- `Button` in `registry/ui/button.tsx` is the reference component; match its style.

## Checks before you're done
```
bun run build:registry
bun x tsc -p tsconfig.json --noEmit
bun run --cwd apps/docs typecheck
bun run --cwd apps/docs build
bun test
```
All must pass. Don't commit; the lead reviews and commits.
