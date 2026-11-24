import { existsSync } from "node:fs"
import { readdir, readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"

const rootDir = join(import.meta.dir, "..")
const [name, ...titleWords] = process.argv.slice(2)

if (!name || !/^[a-z][a-z0-9-]*$/.test(name)) {
  console.error('Usage: bun run new <kebab-name> ["Title"]   e.g. bun run new date-picker "Date picker"')
  process.exit(1)
}

const pascal = name.replace(/(^|-)([a-z0-9])/g, (_, __, char: string) => char.toUpperCase())
const title = titleWords.join(" ") || pascal.replace(/([a-z])([A-Z])/g, "$1 $2")
const files = {
  component: join(rootDir, "registry/ui", `${name}.tsx`),
  meta: join(rootDir, "registry/ui", `${name}.json`),
  demo: join(rootDir, "apps/docs/src/demos", `${name}.tsx`),
}

for (const path of Object.values(files)) {
  if (existsSync(path)) {
    console.error(`${path} already exists.`)
    process.exit(1)
  }
}

const demoDir = join(rootDir, "apps/docs/src/demos")
const orders = await Promise.all(
  (await readdir(demoDir)).map(async (file) => Number((await readFile(join(demoDir, file), "utf8")).match(/export const order = (\d+)/)?.[1] ?? 0)),
)
const order = Math.max(0, ...orders) + 10

await writeFile(
  files.component,
  `import type { ComponentProps } from "react"
import { cn } from "@plumbago/lib/cn"

export type ${pascal}Props = Omit<ComponentProps<"div">, "className"> & {
  className?: string
}

export function ${pascal}({ className, ...props }: ${pascal}Props) {
  return <div data-slot="${name}" className={cn("", className)} {...props} />
}
`,
)
await writeFile(files.meta, `${JSON.stringify({ title, description: `TODO: one sentence about ${title.toLowerCase()} in Graphite voice.` }, null, 2)}\n`)
await writeFile(
  files.demo,
  `import { ${pascal} } from "@plumbago/ui/${name}"
import { Stage, Stages } from "../site/stage.tsx"

export const order = ${order}

export default function ${pascal}Demo() {
  return (
    <Stages>
      <Stage label="On the page">
        <${pascal} />
      </Stage>
      <Stage label="Inside an island" tone="surface">
        <${pascal} />
      </Stage>
    </Stages>
  )
}
`,
)

console.log(`Created ${name}:
  registry/ui/${name}.tsx
  registry/ui/${name}.json   (write the description)
  apps/docs/src/demos/${name}.tsx   (order ${order})`)
