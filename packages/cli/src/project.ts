import { existsSync } from "node:fs"
import { readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"
import { CliError } from "./output.ts"
import type { PlumbagoConfig } from "./types.ts"

export const configFile = "plumbago.json"

export async function readConfig(cwd: string): Promise<PlumbagoConfig> {
  const path = join(cwd, configFile)
  if (!existsSync(path)) throw new CliError(`No ${configFile} here. Run "npx plumbago init" first.`)
  return JSON.parse(await readFile(path, "utf8")) as PlumbagoConfig
}

export async function writeConfig(cwd: string, config: PlumbagoConfig) {
  await writeFile(join(cwd, configFile), `${JSON.stringify(config, null, 2)}\n`)
}

export async function readPackageJson(cwd: string) {
  const path = join(cwd, "package.json")
  if (!existsSync(path)) throw new CliError("No package.json here. Run plumbago from your project's root.")
  return JSON.parse(await readFile(path, "utf8")) as { dependencies?: Record<string, string>; devDependencies?: Record<string, string> }
}

const cssCandidates = [
  "src/index.css",
  "src/app/globals.css",
  "app/globals.css",
  "src/styles/globals.css",
  "styles/globals.css",
  "src/styles.css",
  "src/global.css",
  "app/app.css",
  "src/App.css",
]

export async function findTailwindCss(cwd: string) {
  for (const candidate of cssCandidates) {
    const path = join(cwd, candidate)
    if (!existsSync(path)) continue
    if (/@import\s+["']tailwindcss["']/.test(await readFile(path, "utf8"))) return candidate
  }
  return null
}

export function stripJsonc(text: string) {
  let out = ""
  let inString = false
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    const next = text[i + 1]
    if (inString) {
      out += char
      if (char === "\\") {
        out += next ?? ""
        i++
      } else if (char === '"') inString = false
      continue
    }
    if (char === '"') {
      inString = true
      out += char
    } else if (char === "/" && next === "/") {
      while (i < text.length && text[i] !== "\n") i++
      out += "\n"
    } else if (char === "/" && next === "*") {
      i += 2
      while (i < text.length && !(text[i] === "*" && text[i + 1] === "/")) i++
      i++
    } else out += char
  }
  return out.replace(/,(\s*[}\]])/g, "$1")
}

async function readTsconfigPaths(cwd: string) {
  for (const file of ["tsconfig.app.json", "tsconfig.json", "jsconfig.json"]) {
    const path = join(cwd, file)
    if (!existsSync(path)) continue
    try {
      const parsed = JSON.parse(stripJsonc(await readFile(path, "utf8"))) as { compilerOptions?: { paths?: Record<string, string[]> } }
      if (parsed.compilerOptions?.paths) return parsed.compilerOptions.paths
    } catch {
      continue
    }
  }
  return null
}

export async function detectLayout(cwd: string) {
  const sourceRoot = existsSync(join(cwd, "src")) ? "src" : "."
  const paths = await readTsconfigPaths(cwd)
  const atAlias = paths?.["@/*"]?.[0]?.replace(/^\.\//, "").replace(/\/\*$/, "")
  const base = atAlias ?? sourceRoot
  const prefix = (folder: string) => (base === "." || base === "" ? folder : `${base}/${folder}`)
  return {
    paths: { ui: prefix("components/ui"), lib: prefix("lib") },
    aliases: atAlias !== undefined ? { ui: "@/components/ui", lib: "@/lib" } : null,
  }
}
