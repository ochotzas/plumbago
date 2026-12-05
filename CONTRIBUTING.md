# Contributing

Thanks for helping. Bugs, ideas and new components are all welcome. For anything bigger than a small fix, open an issue or a discussion first, so we can agree on the shape before you build it.

## Run it

You need [Bun](https://bun.sh).

```sh
bun install
bun run dev                  docs site with live reload
bun run new <name> "Title"   scaffold a component, its metadata and its docs examples
bun run shots <name>         screenshot its docs page in light, dark, wide and on a phone
bun run check                lint, typecheck, tests and build
bun run format               fix formatting
```

## Where things are

- `registry/` the components, helpers and theme: the source of truth that the CLI copies into projects
- `packages/cli/` the `plumbago` command, with the registry bundled in so it works offline
- `apps/docs/` the docs site, which also serves the registry as JSON; it finds components and examples on its own
- `tests/` the CLI end to end in temporary projects, and rules every registry file has to follow
- [AGENTS.md](AGENTS.md) the full rules for writing a component: tokens, motion, accessibility and the hard rules below

## The rules that matter most

- No code comments or doc strings, in any file. Names and structure explain the code; a test enforces it in `registry/`.
- Look and motion follow the Graphite design system: graphite surfaces, ink for emphasis, color only for meaning, one spring for every motion, and a blur fade for everything that appears or leaves.
- Behavior and accessibility come from [Base UI](https://base-ui.com). Touch targets reach 44px, and reduced motion only fades.
- Components must work when copied into a fresh Vite + React + Tailwind v4 app with strict TypeScript.

## Pull requests

1. Make a branch from `main` and keep the change focused.
2. Run `bun run check`. For anything visual, look at `bun run shots <name>` too.
3. Open a pull request. The checks have to pass before it can merge, and it lands as one squashed commit, so the title should read as a plain sentence about what changed.

## Releases

A release is a version of the `plumbago` CLI. In a pull request, bump the version in `packages/cli/package.json` and add a section to the top of [CHANGELOG.md](CHANGELOG.md):

```md
## 0.2.0 - 2027-01-15

- What changed, in plain words.
```

After it merges, tag main and push the tag:

```sh
git tag v0.2.0 && git push origin v0.2.0
```

The release workflow runs the checks, publishes to npm with provenance and creates the GitHub release from the changelog. The docs Changelog page reads the same file.

By contributing you agree your work is released under the [Apache 2.0 license](LICENSE), and that you'll follow the [code of conduct](CODE_OF_CONDUCT.md).
