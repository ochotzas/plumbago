import { existsSync } from "node:fs"
import { join } from "node:path"
import { bold, CliError, dim, say } from "../output.ts"
import { decodePreset, describePreset } from "../presets.ts"
import { configFile, detectLayout, findTailwindCss, readPackageJson, writeConfig } from "../project.ts"
import type { PlumbagoConfig } from "../types.ts"
import { add } from "./add.ts"

export type InitOptions = {
  cwd: string
  css?: string
  registry?: string
  preset?: string
  force: boolean
  install: boolean
}

export async function init(options: InitOptions) {
  const manifest = await readPackageJson(options.cwd)
  if (existsSync(join(options.cwd, configFile)) && !options.force) {
    throw new CliError(`${configFile} already exists. Add components with "npx plumbago add <name>", or pass --force to set it up again.`)
  }
  const preset = options.preset ? decodePreset(options.preset) : null
  if (options.preset && !preset)
    throw new CliError(
      `"${options.preset}" isn't a Plumbago preset code. Make one on the Create page of the Plumbago docs, or leave out --preset for the Graphite defaults.`,
    )
  const css = options.css ?? (await findTailwindCss(options.cwd))
  if (!css) {
    throw new CliError('Couldn\'t find a CSS file that imports Tailwind. Set up Tailwind CSS v4 (@import "tailwindcss";) first, or pass --css <path>.')
  }
  if (!existsSync(join(options.cwd, css))) throw new CliError(`${css} doesn't exist.`)
  const deps = { ...manifest.dependencies, ...manifest.devDependencies }
  if (!("react" in deps)) say(`${bold("Note")} ${dim("react isn't in package.json. Plumbago components need React 19.")}`)
  const layout = await detectLayout(options.cwd)
  const config: PlumbagoConfig = {
    ...(options.registry ? { registry: options.registry } : {}),
    css,
    ...(preset && options.preset ? { preset: options.preset.trim().toLowerCase() } : {}),
    paths: layout.paths,
    aliases: layout.aliases ?? { ui: "", lib: "" },
  }
  await writeConfig(options.cwd, config)
  say(`${bold("Plumbago")} ${dim(`components go to ${config.paths.ui}, helpers to ${config.paths.lib}, theme next to ${css}`)}`)
  if (preset) say(`${bold("Preset")} ${dim(describePreset(preset))}`)
  await add(["theme", "cn"], { cwd: options.cwd, registry: options.registry, overwrite: options.force, install: options.install })
  say()
  say(`Done. Add components with ${bold("npx plumbago add button")}`)
}
