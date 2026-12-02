import { existsSync } from "node:fs"
import { mkdir, readFile, writeFile } from "node:fs/promises"
import { dirname, join, relative } from "node:path"
import { detectPackageManager, installPackages } from "../install.ts"
import { bold, dim, green, say, yellow } from "../output.ts"
import { applyPresetToCss, decodePreset, defaultPreset, fontImport, fontImportPattern, type Preset } from "../presets.ts"
import { readConfig, readPackageJson } from "../project.ts"
import { registrySource, resolveItems } from "../registry.ts"
import type { PlumbagoConfig, RegistryFile } from "../types.ts"

export type AddOptions = {
  cwd: string
  registry?: string
  overwrite: boolean
  install: boolean
}

function targetPath(cwd: string, config: PlumbagoConfig, file: RegistryFile) {
  if (file.type === "ui") return join(cwd, config.paths.ui, file.path)
  if (file.type === "lib") return join(cwd, config.paths.lib, file.path)
  return join(cwd, dirname(config.css), file.path)
}

function importBase(cwd: string, config: PlumbagoConfig, kind: "ui" | "lib", fromDir: string) {
  const alias = config.aliases[kind]
  if (alias) return alias.replace(/\/$/, "")
  const path = relative(fromDir, join(cwd, config.paths[kind])) || "."
  return path.startsWith(".") ? path : `./${path}`
}

export function rewriteImports(content: string, bases: { ui: string; lib: string }) {
  return content.replaceAll("@plumbago/ui/", `${bases.ui}/`).replaceAll("@plumbago/lib/", `${bases.lib}/`)
}

export function presetOf(config: PlumbagoConfig): Preset {
  return (config.preset && decodePreset(config.preset)) || defaultPreset
}

export async function linkTheme(cwd: string, config: PlumbagoConfig, themeFile: string) {
  const cssPath = join(cwd, config.css)
  const css = await readFile(cssPath, "utf8")
  const importPath = `./${relative(dirname(cssPath), themeFile)}`
  const lines = css.split("\n")
  let changed = false
  if (!css.includes(importPath)) {
    const tailwindAt = lines.findIndex((text) => /@import\s+["']tailwindcss["']/.test(text))
    lines.splice(tailwindAt + 1, 0, `@import "${importPath}";`)
    changed = true
  }
  const wantedFont = fontImport(presetOf(config))
  const fontAt = lines.findIndex((text) => fontImportPattern.test(text))
  if (fontAt >= 0 && lines[fontAt] !== wantedFont) {
    if (wantedFont) lines[fontAt] = wantedFont
    else lines.splice(fontAt, 1)
    changed = true
  } else if (fontAt < 0 && wantedFont) {
    lines.unshift(wantedFont)
    changed = true
  }
  if (changed) await writeFile(cssPath, lines.join("\n"))
  return changed
}

export async function add(names: string[], options: AddOptions) {
  const config = await readConfig(options.cwd)
  const source = registrySource(options.registry ?? config.registry, options.cwd)
  const items = await resolveItems(source, names)
  const written: string[] = []
  const unchanged: string[] = []
  const kept: string[] = []
  for (const item of items) {
    for (const file of item.files) {
      const target = targetPath(options.cwd, config, file)
      const fromDir = dirname(target)
      const content =
        file.type === "style"
          ? applyPresetToCss(file.content, presetOf(config))
          : rewriteImports(file.content, {
              ui: importBase(options.cwd, config, "ui", fromDir),
              lib: importBase(options.cwd, config, "lib", fromDir),
            })
      const shown = relative(options.cwd, target)
      if (existsSync(target)) {
        const current = await readFile(target, "utf8")
        if (current === content) {
          unchanged.push(shown)
          if (file.type === "style") await linkTheme(options.cwd, config, target)
          continue
        }
        if (!options.overwrite) {
          kept.push(shown)
          continue
        }
      }
      await mkdir(fromDir, { recursive: true })
      await writeFile(target, content)
      written.push(shown)
      if (file.type === "style" && (await linkTheme(options.cwd, config, target))) written.push(`${config.css} ${dim("(imports the theme)")}`)
    }
  }
  for (const path of written) say(`${green("✓")} ${path}`)
  for (const path of unchanged) say(`${dim("·")} ${path} ${dim("already up to date")}`)
  for (const path of kept) say(`${yellow("!")} ${path} ${dim("changed locally, kept yours. Use --overwrite to replace it.")}`)

  const manifest = await readPackageJson(options.cwd)
  const installed = { ...manifest.dependencies, ...manifest.devDependencies }
  const missing = [...new Set(items.flatMap((item) => item.dependencies))].filter((spec) => {
    const name = spec.startsWith("@") ? `@${spec.slice(1).split("@")[0]}` : spec.split("@")[0]
    return name !== undefined && !(name in installed)
  })
  if (missing.length === 0) return
  if (!options.install) {
    say()
    say(`${bold("Install")} ${missing.join(" ")}`)
    say(dim(`  ${detectPackageManager(options.cwd)} ${detectPackageManager(options.cwd) === "npm" ? "install" : "add"} ${missing.join(" ")}`))
    return
  }
  say()
  say(`${bold("Installing")} ${missing.join(" ")}`)
  await installPackages(options.cwd, missing)
}
