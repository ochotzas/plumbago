@AGENTS.md

## For Claude

- Load the `graphite` skill before any UI work here, and run its checklist before calling a component done.
- For a new component, follow the `new-component` skill in `.claude/skills/`.
- Read Base UI's bundled docs in `node_modules/@base-ui/react/docs/react/` before using a Base UI part.
- Verify visually with `bun run shots <name>` and read the PNGs in `.tmp/shots`; don't call UI work done from code alone.

## Git

- Work on a branch, never on `main`. When a step is done and `bun run check` passes, commit, push, and open the pull request with `gh pr create`. Merge it with `gh pr merge --squash --delete-branch` once the `check` workflow passes, then switch back to an updated `main`.

## Working as a team

The main session (Opus) leads: it plans, writes briefs, reviews diffs, makes judgment calls and commits. Hand the hands-on work to cheaper agents to save usage; the user has asked for this.

- New component or a big rework: a `component-builder` agent (Sonnet) per component, with a brief that names the component, the Graphite sections to follow, the Base UI parts, the examples wanted and anything shared it may touch.
- Several components at once: give each builder its own worktree, because builds and screenshots write to shared folders. Don't use `isolation: "worktree"`: it branches from `origin/main`, which can be behind local `main`. Instead run `git worktree add -b build-<name> .claude/worktrees/build-<name> main` and `bun install` there, and tell the builder to work only in that path. Merge the branches one by one, run `bun run check` after each, then remove the worktrees.
- Looking at screenshots: a `visual-reviewer` agent (Sonnet) instead of reading every PNG in the main session.
- Finding code across many files: the built-in `Explore` agent.
- Keep small edits, CLI changes, registry build changes and anything that needs a decision from the user in the main session.
- The lead reads every diff a builder produced before committing it, and runs `bun run check` itself once before the commit.
