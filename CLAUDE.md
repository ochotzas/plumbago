@AGENTS.md

## For Claude

- Load the `graphite` skill before any UI work here, and run its checklist before calling a component done.
- For a new component, follow the `new-component` skill in `.claude/skills/`.
- Read Base UI's bundled docs in `node_modules/@base-ui/react/docs/react/` before using a Base UI part.
- Verify visually with `bun run shots <name>` and read the PNGs in `.tmp/shots`; don't call UI work done from code alone.
