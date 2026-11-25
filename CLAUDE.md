@AGENTS.md

## For Claude

- Load the `graphite` skill before any UI work here, and run its checklist before calling a component done.
- For a new component, follow the `new-component` skill in `.claude/skills/`.
- Read Base UI's bundled docs in `node_modules/@base-ui/react/docs/react/` before using a Base UI part.
- Verify visually with `bun run shots <name>` and read the PNGs in `.tmp/shots`; don't call UI work done from code alone.

## Working as a team

The main session (Opus) leads: it plans, writes briefs, reviews diffs, makes judgment calls and commits. Hand the hands-on work to cheaper agents to save usage; the user has asked for this.

- New component or a big rework: a `component-builder` agent (Sonnet) per component, with a brief that names the component, the Graphite sections to follow, the Base UI parts, the examples wanted and anything shared it may touch.
- Several components at once: run builders in parallel with `isolation: "worktree"`, because builds and screenshots write to shared folders. Merge their worktrees one by one and run `bun run check` after each.
- Looking at screenshots: a `visual-reviewer` agent (Sonnet) instead of reading every PNG in the main session.
- Finding code across many files: the built-in `Explore` agent.
- Keep small edits, CLI changes, registry build changes and anything that needs a decision from the user in the main session.
- The lead reads every diff a builder produced before committing it, and runs `bun run check` itself once before the commit.
