# Plumbago

Calm, graphite-toned React components you copy into your project and own. Built on [Base UI](https://base-ui.com) and Tailwind CSS v4, styled by the Graphite design system.

Plumbago is the old name for graphite, the stuff inside pencils.

## Use it

In a React project with Tailwind CSS v4:

```sh
npx plumbago init
npx plumbago add button select menu
npx plumbago list
npx plumbago apply a2222
```

`init` writes `plumbago.json`, copies the theme next to your Tailwind CSS file and imports it, and adds the `cn` helper. `add` copies components and whatever they need into `components/ui`, rewrites their imports for your project and installs missing packages. Files you've changed are kept unless you pass `--overwrite`.

To change the accent, the grays, the corners or the font, make a preset on the docs' Create page. It gives you a short code: start a project with it (`npx plumbago init --preset <code>`), or restyle one you already have (`npx plumbago apply <code>`). `apply` only changes those values in your theme, so your own edits stay.

## Work on it

```sh
bun install
bun run dev            docs site
bun run new <name>   scaffold a component
bun run shots <name> screenshot it in light, dark and on a phone
bun run check        lint, typecheck, tests and build
```

- `registry/` the components, helpers and theme: the source of truth
- `packages/cli/` the `plumbago` command, with the registry bundled in
- `apps/docs/` the docs site, which also serves the registry as JSON. `bun run build` puts a static site in `apps/docs/dist` that works on any static host; page links fall back to the app through `_redirects` (Netlify, Cloudflare Pages) or `404.html` (GitHub Pages)
- `AGENTS.md` how the project works and how components are written (Claude reads it through `CLAUDE.md`)

## License

Apache 2.0
