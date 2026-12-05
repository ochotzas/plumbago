# plumbago

Calm, graphite-toned React components you copy into your project and own. Built on Base UI and Tailwind CSS v4.

Docs and every component: https://plumbago.ochotzas.com

## Use it

In a React project with Tailwind CSS v4:

```sh
npx plumbago init
npx plumbago add button sheet
```

`init` copies the theme next to your Tailwind CSS file, imports it, and adds the `cn` helper. `add` copies components and the helpers they use into `components/ui`, and installs any packages they need. From then on the files are yours to change.

| Command          | What it does                                                |
| ---------------- | ----------------------------------------------------------- |
| `init`           | Sets up the theme, the `cn` helper and `plumbago.json`      |
| `add <names...>` | Copies components into your project                         |
| `list`           | Shows every component you can add                           |
| `apply <preset>` | Restyles your theme with a preset code from the Create page |

Files you've changed are kept when you run `add` again, unless you pass `--overwrite`. The CLI works offline: the components ship inside it.

## License

Apache 2.0
