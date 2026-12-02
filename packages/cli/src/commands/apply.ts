import { existsSync } from "node:fs"
import { readFile, writeFile } from "node:fs/promises"
import { dirname, join, relative } from "node:path"
import { bold, CliError, dim, green, say } from "../output.ts"
import { applyPresetToCss, decodePreset, describePreset } from "../presets.ts"
import { readConfig, writeConfig } from "../project.ts"
import { linkTheme } from "./add.ts"

export type ApplyOptions = {
  cwd: string
}

export const themeFileName = "plumbago.css"

export async function apply(code: string | undefined, options: ApplyOptions) {
  if (!code) throw new CliError('Name a preset code, like "npx plumbago apply a0000". Make one on the Create page of the Plumbago docs.')
  const preset = decodePreset(code)
  if (!preset) throw new CliError(`"${code}" isn't a Plumbago preset code. Make one on the Create page of the Plumbago docs.`)
  const config = await readConfig(options.cwd)
  const themeFile = join(options.cwd, dirname(config.css), themeFileName)
  if (!existsSync(themeFile)) throw new CliError(`Couldn't find ${relative(options.cwd, themeFile)}. Run "npx plumbago init --preset ${code}" first.`)
  const next = { ...config, preset: code.trim().toLowerCase() }
  await writeConfig(options.cwd, next)
  const current = await readFile(themeFile, "utf8")
  const themed = applyPresetToCss(current, preset)
  if (themed !== current) await writeFile(themeFile, themed)
  const linked = await linkTheme(options.cwd, next, themeFile)
  say(`${green("✓")} ${relative(options.cwd, themeFile)} ${dim(describePreset(preset))}`)
  if (linked) say(`${green("✓")} ${config.css} ${dim("(font import)")}`)
  say()
  say(`Done. Your components pick up the new theme ${bold("without changes")}.`)
}
