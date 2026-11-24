#!/usr/bin/env node
import { resolve } from "node:path"
import { parseArgs } from "node:util"
import manifest from "../package.json" with { type: "json" }
import { add } from "./commands/add.ts"
import { init } from "./commands/init.ts"
import { list } from "./commands/list.ts"
import { bold, CliError, dim, red, say } from "./output.ts"

const help = `${bold("plumbago")} ${dim(manifest.version)}
Copy calm, graphite-toned React components into your project.

${bold("Usage")}
  npx plumbago init              Set up the theme and helpers in a React + Tailwind v4 project
  npx plumbago add <names...>    Add components, with what they depend on
  npx plumbago list              Show every component

${bold("Options")}
  --cwd <path>        Project root (default: current folder)
  --css <path>        Your Tailwind CSS file, for init
  --registry <url>    Read components from another registry (URL or folder)
  --overwrite         Replace files you've changed (add)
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
  if (command === "init") return init({ cwd, css: values.css, registry: values.registry, force: values.force, install })
  if (command === "add") {
    if (rest.length === 0) throw new CliError('Name at least one component, like "npx plumbago add button". See them all with "npx plumbago list".')
    return add(rest, { cwd, registry: values.registry, overwrite: values.overwrite, install })
  }
  if (command === "list") return list({ cwd, registry: values.registry })
  throw new CliError(`Unknown command "${command}". Run "npx plumbago --help".`)
}

if (import.meta.main) {
  run(process.argv.slice(2)).catch((error: unknown) => {
    const message = error instanceof CliError || (error instanceof TypeError && "code" in error) ? error.message : error instanceof Error ? (error.stack ?? error.message) : String(error)
    say(`${red("✗")} ${message}`)
    process.exitCode = 1
  })
}
