import { readFile } from "node:fs/promises"
import { isAbsolute, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { CliError } from "./output.ts"
import type { RegistryIndexEntry, RegistryItem } from "./types.ts"

const bundledRegistry = fileURLToPath(new URL("./registry/", import.meta.url))

export function registrySource(explicit: string | undefined, cwd: string) {
  const source = explicit ?? process.env.PLUMBAGO_REGISTRY ?? bundledRegistry
  if (/^https?:\/\//.test(source)) return source.replace(/\/$/, "")
  return isAbsolute(source) ? source : resolve(cwd, source)
}

async function readJson<T>(source: string, file: string): Promise<T> {
  if (/^https?:\/\//.test(source)) {
    const response = await fetch(`${source}/${file}`)
    if (response.status === 404) throw new CliError(`Not found in the registry: ${file.replace(/\.json$/, "")}`)
    if (!response.ok) throw new CliError(`The registry answered ${response.status} for ${file}.`)
    return (await response.json()) as T
  }
  const text = await readFile(join(source, file), "utf8").catch(() => {
    throw new CliError(`Not found in the registry: ${file.replace(/\.json$/, "")}`)
  })
  return JSON.parse(text) as T
}

export function readIndex(source: string) {
  return readJson<RegistryIndexEntry[]>(source, "index.json")
}

export function readItem(source: string, name: string) {
  if (!/^[a-z0-9-]+$/.test(name)) throw new CliError(`"${name}" is not a component name.`)
  return readJson<RegistryItem>(source, `${name}.json`)
}

export async function resolveItems(source: string, names: string[]) {
  const resolved = new Map<string, RegistryItem>()
  const visit = async (name: string) => {
    if (resolved.has(name)) return
    const item = await readItem(source, name)
    for (const dependency of item.registryDependencies) await visit(dependency)
    resolved.set(name, item)
  }
  for (const name of names) await visit(name)
  return [...resolved.values()]
}
