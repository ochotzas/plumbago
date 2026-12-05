# Plumbago

Plumbago is the Graphite design system as copy-in React components, in the spirit of shadcn/ui but with its own CLI and registry. Base UI gives behavior and accessibility, Tailwind CSS v4 gives style, and `npx plumbago add <name>` copies a component's source into a project, which then owns it. Plumbago is the old name for graphite.

## Layout

- `registry/` the source of truth that gets copied into projects
  - `ui/<name>.tsx` a component, `ui/<name>.json` its `{ "title", "description" }`
  - `lib/cn.ts` (+ `cn.json`) the class-merging helper, aware of Plumbago's tokens
  - `styles/plumbago.css` (+ `plumbago.json`) the theme: Graphite tokens as `--pb-*` variables, light and dark, mapped to Tailwind utilities with `@theme inline`
- `scripts/build-registry.ts` turns `registry/` into JSON items (one per component plus `index.json`) in `apps/docs/public/r`. It works out npm dependencies from imports (versions pinned from the root `package.json`) and registry dependencies from `@plumbago/*` imports, and fails on relative imports, unpinned packages or missing metadata.
- `packages/cli/` the `plumbago` npm package. `src/main.ts` is the bin entry, `src/index.ts` exports `run(argv)` for tests, `src/commands/{init,add,apply,list,skill,mcp}.ts` do the work. `src/skill.ts` holds the Claude Code skill text, which the docs' Use with AI page shows too. `mcp` speaks MCP over stdin and stdout, so nothing else may write to stdout while it runs: tools call commands through `collectOutput`. The built registry is bundled into `dist/registry`, so the CLI works offline; `--registry <url|folder>` or `PLUMBAGO_REGISTRY` points it elsewhere.
- `apps/docs/` a Vite + React docs site laid out like ui.shadcn.com: Getting started guides (`src/site/guides.tsx`), one page per component at `/components/<name>` (`src/site/component-page.tsx`: Preview/Code, Command/Manual install, usage, examples, API reference), an "On this page" list and ⌘K search. It finds components through `import.meta.glob` on `registry/ui/*.json` and `src/examples/<name>/`, so adding a component never means editing a list.
  - Each page's title, description, canonical link and structured data come from `src/site/page-head.ts`. The build writes them into every page's HTML along with `sitemap.xml`, and the app swaps them as you navigate. A new guide page needs its entry there; component pages take theirs from `registry/ui/<name>.json`.
  - For agents, the build also writes a Markdown copy of every page (`<path>.md`, the home page as `index.md`), `llms.txt` and `llms-full.txt`, from `src/markdown/pages.tsx`. Guide pages are rendered on the server and converted, so they follow the site; component pages are built from their metadata, usage, examples and source. The dev server serves the same files.
  - `src/examples/<name>/index.ts` exports the sidebar `icon` (Lucide), a short `usage` snippet and the `examples` order; `"demo"` is the big preview at the top, the rest become titled examples (`with-icon` → "With icon"); an optional `titles` record overrides one (`{ "pop-up-button": "Pop-up button" }`).
  - `src/examples/<name>/<slug>.tsx` is one standalone example with a default export. Its source is shown in the Code tab exactly as written (with `@plumbago/*` shown as `@/components/ui` and `@/lib`), so it must read as code someone would copy: no docs-only wrappers. Show the inside-an-island case by wrapping in `<Island>`.
- `tests/` Bun tests: CLI end to end in temp projects, and registry rules.

## Commands

```
bun install
bun run dev                  docs site with live reload
bun run new <name> "Title"   scaffold registry/ui/<name>.tsx, .json and apps/docs/src/examples/<name>/
bun run shots [pages...]     build, then screenshot full docs pages (component names, or introduction, installation, theming, cli) at 1440 light/dark, 1920, 2560 and 390 into .tmp/shots; fails on console errors or sideways scroll
bun run check                lint + typecheck + tests + build; must pass before every commit
bun run format               Biome fix and format
```

## Hard rules

- **No code comments and no doc strings, in any file**, including config and CSS. Names and structure explain the code. `tests/registry.test.ts` fails on comments in registry files.
- Look and behavior come from Graphite, in `/Users/olger/Projects/design` (also the `graphite` skill for Claude): `components.md`, `motion.md`, `foundations.md`, `checklist.md`, and the working HTML references in `examples/` (`showcase.html`, `selectors.html`, `motion.html`). When Graphite and a habit disagree, Graphite wins.
- Behavior and accessibility come from Base UI (`@base-ui/react`). Its docs ship in `node_modules/@base-ui/react/docs/react/` (`components/*.md`, `handbook/*.md`, `utils/`). They are the source of truth for its API; don't rely on memory of older Base UI or Radix.
- Inside `registry/`, import other registry files only as `@plumbago/lib/<name>` and `@plumbago/ui/<name>`, never relatively. The CLI rewrites these per project.
- Only import npm packages pinned in the root `package.json`. Adding one means adding it there first.
- Components must work when copied into a fresh Vite + React + Tailwind v4 app with strict TypeScript (`erasableSyntaxOnly`, `verbatimModuleSyntax`, `noUnusedLocals`). No enums, no namespaces, no parameter properties.

## Writing a component

- Start with `bun run new <name> "Title"`, then write `registry/ui/<name>.tsx`, the one-sentence description in `<name>.json` (Graphite voice: plain, specific, no hype), and examples with realistic content (a restaurant menu app or a tasks app): a `demo`, then one small example per variant or state worth seeing, including inside an island. Examples may import `lucide-react` icons (1.75 stroke); registry components never do.
- `registry/ui/button.tsx` is the reference. Named exports only. Accept `className?: string` (string only) and pass it last through `cn(...)`. Put `data-slot="<name>"` on the root and `data-slot="<name>-<part>"` on parts. Wrap Base UI parts and keep their props; export named parts for compound components.
- Tokens are Tailwind utilities:
  - color: `bg-bg bg-surface bg-press bg-track text-ink text-ink-2 text-ink-3 text-on-ink bg-ink border-line ring-ring bg-scrim`, `accent success warning danger` and their `-tint`, categories `cat-<slate|sage|sand|clay|rose|lilac>` with `-tint` and `-text`
  - context fills `bg-fill-secondary` (secondary buttons, chips) and `bg-fill-field` (inputs): they switch on their own inside an `on-surface` container such as `Island`
  - type `text-caption text-footnote text-body text-headline text-title2 text-title1 text-stat`; radius `rounded-sm` 8, `rounded-md` 14, `rounded-lg` 22, `rounded-xl` 34, `rounded-full`; `shadow-float`; spacing `p-gutter`, `max-w-read`, `max-w-app`
  - motion `ease-spring duration-spring` (and `-fast`, `-slow`), `ease-out ease-in duration-fast duration-base`, `active:scale-press`, animations `animate-pop-in animate-menu-in animate-fade-out animate-sheet-in animate-dialog-in animate-toast-in animate-skeleton animate-spin-turn`
- **Everything that appears, disappears or changes uses the blur fade.** In: opacity 0 → 1, `blur(8px)` → 0, from `translateY(6px) scale(0.98)`, on the spring (`duration-spring ease-spring`). Out: opacity → 0, `blur(8px)`, `translateY(-4px) scale(0.98)`, `duration-base ease-in`. Small things (checks, tags, badges, icons) use a 2–4px blur. This covers rows added or removed, labels and values that change, messages, errors, empty states and loading swaps. Short text that changes in place (a button label, a value, a title) uses `@plumbago/lib/blur-swap`. Never a plain cut, never a slide on its own. Write it with Base UI's `data-starting-style` / `data-ending-style` or CSS `starting:` so motion can be interrupted; things that unmount without Base UI keep a leaving state until the blur ends. Use `motion-safe:` for blur, translate and scale, so reduced motion only fades. Animate transform, opacity and filter; the popup morph below is the one exception. No looping motion on things that aren't loading.
- **Popups grow out of what opened them** (Apple style). Every popup with a button or field as its trigger uses `@plumbago/lib/morph`: `morphFromTrigger` on the positioner and `morphPanel` on the popup. The popup drops its own `bg-surface` and `shadow-float`, because the positioner draws them on a layer that follows the shape. It starts as the trigger's own shape, in the same spot and size, and grows into the panel with corners and shadow following, while its contents blur in. On close it runs the same path in reverse over the same 350ms: the contents blur out first, the shape shrinks all the way back into the trigger, and it only dissolves in the last 80ms once it sits on the trigger. Set `[--morph-gap:<sideOffset>px]` (or the `--morph-gap` style), `[--morph-radius-start:14px]` for field triggers, and `[--morph-radius-end:22px]` for `rounded-lg` panels. Menus open over their button, with `--morph-gap` set to minus the anchor height. A popup tied to a text input you type in (combobox) uses `morphUnfold` instead, so it never covers the input. Popups without a trigger to grow from (submenus, context menus, tooltips) use the blur fade with a small scale. Panels are `rounded-md p-1.5` and stay inside the screen.
- Touch targets reach 44px; use an invisible `after:` hit area when the visual is smaller. Decorative SVGs get `aria-hidden="true"`.
- Before calling it done: `bun run check`, then `bun run shots <name>` and look at the screenshots against Graphite's `checklist.md`.

## Changing the CLI

- Keep it dependency-free (Node built-ins only) and runnable on Node 20+.
- Every behavior change gets a test in `tests/cli.test.ts` that runs `run([...])` against a temp project with `--registry .tmp/registry --no-install`.
- Messages are plain sentences that say what to do next.

## Working on GitHub

- `main` is protected: every change goes through a branch and a pull request, the `check` workflow must pass, and pull requests merge as one squashed commit. Name branches after the change (`fix-sheet-gap`, `add-rating`).
- Write the pull request title as the commit message it becomes: one plain sentence about what changed.
- Issues use the forms in `.github/ISSUE_TEMPLATE`; questions go to Discussions; security reports go privately to the address in `SECURITY.md`.

## Releasing

- `CHANGELOG.md` is the one record of releases; the docs Changelog page and the GitHub release both read it. Sections are `## <version> - <YYYY-MM-DD>` followed by `- ` lines in plain words. `tests/repo.test.ts` fails when its newest version differs from `packages/cli/package.json`.
- In a pull request, bump `packages/cli/package.json` and add the changelog section. After it merges, tag main with `v<version>` and push the tag.
- `.github/workflows/release.yml` then checks that the tag matches the version and the changelog, runs the checks, publishes to npm with provenance through trusted publishing (no token) and creates the GitHub release with the changelog notes. Never run `npm publish` by hand, and ask before pushing a release tag.
- The README's component table links every component's docs page; `tests/repo.test.ts` fails when a new component is missing from it.
