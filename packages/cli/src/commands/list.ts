import { bold, dim, say } from "../output.ts"
import { readConfig } from "../project.ts"
import { readIndex, registrySource } from "../registry.ts"

export async function list(options: { cwd: string; registry?: string }) {
  const configured = await readConfig(options.cwd)
    .then((config) => config.registry)
    .catch(() => undefined)
  const index = await readIndex(registrySource(options.registry ?? configured, options.cwd))
  const components = index.filter((entry) => entry.type === "ui")
  const width = Math.max(...components.map((entry) => entry.name.length))
  say(bold("Components"))
  for (const entry of components) say(`  ${entry.name.padEnd(width)}  ${dim(entry.description)}`)
}
