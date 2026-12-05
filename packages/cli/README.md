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
| `skill`          | Adds the Plumbago skill for Claude Code to your project     |
| `mcp`            | Runs the MCP server that agents connect to                  |

Files you've changed are kept when you run `add` again, unless you pass `--overwrite`. The CLI works offline: the components ship inside it.

## With agents

Give Claude Code, Cursor or another agent the Plumbago MCP server, and it can find, read and add components itself:

```sh
claude mcp add plumbago -- npx -y plumbago@latest mcp
```

Setup for other agents, the Claude Code skill and docs as Markdown: https://plumbago.ochotzas.com/agents

## License

Apache 2.0
