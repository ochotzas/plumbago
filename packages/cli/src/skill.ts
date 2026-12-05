export const docsUrl = "https://plumbago.ochotzas.com"

export const skillPath = ".claude/skills/plumbago/SKILL.md"

export const skillMarkdown = `---
name: plumbago
description: Build React UI with Plumbago, calm components that move like iOS, copied into this project with the plumbago CLI. Use when adding or changing UI here, picking a component, styling with the Plumbago theme, or when the user mentions Plumbago, sheets, swipe rows, menus or other components it ships.
---

# Plumbago

This project uses Plumbago: React components built on Base UI and styled with Tailwind CSS v4, copied into the project as source. Once copied, they're this project's files to read and change.

## Find what exists

- \`plumbago.json\` at the project root says where things live: \`paths.ui\` for components, \`paths.lib\` for helpers, \`css\` for the Tailwind file that imports the theme. If it's missing, run \`npx plumbago init\` first.
- Run \`npx plumbago list\` to see every component with a one-line description.
- Read a component's docs as Markdown at ${docsUrl}/components/<name>.md: install, usage, every example and the source. The whole docs are at ${docsUrl}/llms-full.txt.

## Add components, don't rewrite them

- Before building a sheet, menu, select, date picker, toast, swipe row or similar from scratch, check whether Plumbago has it, then run \`npx plumbago add <name>\`. It copies the component, whatever it depends on, and installs missing packages.
- \`add\` keeps files that were changed locally. Pass \`--overwrite\` only when the user wants the upstream version back.
- Import components from the alias in \`plumbago.json\`, usually \`@/components/ui/<name>\`. All exports are named.
- Every component takes \`className\` (a string) and merges it last with \`cn\` from \`@/lib/cn\`. Compound components export their parts, such as \`Sheet\`, \`SheetTrigger\` and \`SheetContent\`.

## Style with the theme

- Use the theme's Tailwind utilities instead of raw colors or sizes:
  - Surfaces and text: \`bg-bg\`, \`bg-surface\`, \`text-ink\`, \`text-ink-2\`, \`text-ink-3\`, \`border-line\`.
  - Meaning: \`accent\`, \`success\`, \`warning\`, \`danger\` and their \`-tint\`.
  - Type: \`text-caption\` to \`text-title1\`. Corners: \`rounded-sm\` to \`rounded-xl\`. Motion: \`ease-spring duration-spring\`.
- Ink carries emphasis and color carries meaning. Use one primary button per screen; other buttons are secondary or plain.
- Group related content on an \`Island\` (a surface panel) on the page background. Don't nest islands.
- To change the accent, grays, corners, density or fonts, make a preset code on ${docsUrl}/create and run \`npx plumbago apply <code>\`. Don't hand-edit the theme's variables for that.

## Keep the motion

- Things that appear or leave use a blur fade on the spring; popups grow out of the button that opened them. The components already do this, so keep their animation classes when restyling.
- Respect reduced motion: blur, translate and scale go behind \`motion-safe:\`.
- Touch targets reach 44px, and decorative icons get \`aria-hidden="true"\`.
`
