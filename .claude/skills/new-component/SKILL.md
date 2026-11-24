---

name: new-component
description: Add a new Plumbago component end to end (registry file, metadata, docs demo, checks, screenshots). Use when asked to build, add or port a component into Plumbago.
---

# New Plumbago component

1. Read the Graphite spec for it in `/Users/olger/Desktop/Projects/design/components.md` (and `motion.md` if it moves), plus the matching HTML in `/Users/olger/Desktop/Projects/design/examples/`. Note sizes, colors, states, motion and keyboard behavior.
2. Read the Base UI docs for the parts you'll wrap in `node_modules/@base-ui/react/docs/react/components/<part>.md`.
3. Run `bun run new <kebab-name> "Title"`.
4. Write `registry/ui/<name>.tsx` following `AGENTS.md` › Writing a component, with `registry/ui/button.tsx` as the model. No comments.
5. Replace the TODO in `registry/ui/<name>.json` with one plain sentence.
6. Write the examples in `apps/docs/src/examples/<name>/`: pick a Lucide `icon` and write `usage` in `index.ts`, then a `demo.tsx` and one small standalone file per variant or state worth seeing (including inside an island), listed in `examples`. Realistic content; each file must read as code someone would copy.
7. If it needs a new npm package, pin it in the root `package.json` first.
8. Run `bun run check` until it passes.
9. Run `bun run shots <name>`, read the PNGs in `.tmp/shots`, compare them with Graphite's `checklist.md`, and fix what's off.
10. If the CLI or registry build needed a change, add a test in `tests/`.
11. Commit with a short message once everything passes.
