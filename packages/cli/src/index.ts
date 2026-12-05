import { resolve } from "node:path"
import { parseArgs } from "node:util"
import manifest from "../package.json" with { type: "json" }
import { add } from "./commands/add.ts"
import { apply } from "./commands/apply.ts"
import { init } from "./commands/init.ts"
import { list } from "./commands/list.ts"
import { mcp } from "./commands/mcp.ts"
import { skill } from "./commands/skill.ts"
import { bold, CliError, dim, say } from "./output.ts"

const help = `${bold("plumbago")} ${dim(manifest.version)}
Copy calm, graphite-toned React components into your project.

${bold("Usage")}
  npx plumbago init              Set up the theme and helpers in a React + Tailwind v4 project
  npx plumbago apply <preset>    Restyle the theme with a preset code from the Create page
  npx plumbago add <names...>    Add components, with what they depend on
  npx plumbago list              Show every component
  npx plumbago skill             Add the Plumbago skill for Claude Code to this project
  npx plumbago mcp               Run the MCP server that agents connect to

${bold("Options")}
  --cwd <path>        Project root (default: current folder)
  --css <path>        Your Tailwind CSS file, for init
  --preset <code>     Start from a preset code made on the Create page, for init
  --registry <url>    Read components from another registry (URL or folder)
  --overwrite         Replace files you've changed (add, skill)
  --force             Set up again over an existing plumbago.json (init)
  --no-install        Print the packages to install instead of installing them
  -h, --help          Show this help
  -v, --version       Show the version`

export async function run(argv: string[]) {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      cwd: { type: "string" },
      css: { type: "string" },
      preset: { type: "string" },
      registry: { type: "string" },
      overwrite: { type: "boolean", default: false },
      force: { type: "boolean", default: false },
      "no-install": { type: "boolean", default: false },
      help: { type: "boolean", short: "h", default: false },
      version: { type: "boolean", short: "v", default: false },
    },
  })
  const [command, ...rest] = positionals
  const cwd = resolve(values.cwd ?? process.cwd())
  const install = !values["no-install"]
  if (values.version) return say(manifest.version)
  if (values.help || !command) return say(help)
  if (command === "init") return init({ cwd, css: values.css, registry: values.registry, preset: values.preset, force: values.force, install })
  if (command === "add") {
    if (rest.length === 0) throw new CliError('Name at least one component, like "npx plumbago add button". See them all with "npx plumbago list".')
    return add(rest, { cwd, registry: values.registry, overwrite: values.overwrite, install })
  }
  if (command === "apply") return apply(rest[0] ?? values.preset, { cwd })
  if (command === "list") return list({ cwd, registry: values.registry })
  if (command === "skill") return skill({ cwd, overwrite: values.overwrite })
  if (command === "mcp") return mcp({ cwd, registry: values.registry })
  throw new CliError(`Unknown command "${command}". Run "npx plumbago --help".`)
}
