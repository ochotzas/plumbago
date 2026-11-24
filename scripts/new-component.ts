import { existsSync } from "node:fs"
import { mkdir, writeFile } from "node:fs/promises"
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
  examples: join(rootDir, "apps/docs/src/examples", name),
}

for (const path of Object.values(files)) {
  if (existsSync(path)) {
    console.error(`${path} already exists.`)
    process.exit(1)
  }
}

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
await mkdir(files.examples)
await writeFile(
  join(files.examples, "index.ts"),
  `import { SquareDashed } from "lucide-react"

export const icon = SquareDashed

export const usage = \`import { ${pascal} } from "@plumbago/ui/${name}"

<${pascal} />\`

export const examples = ["demo", "inside-an-island"]
`,
)
await writeFile(
  join(files.examples, "demo.tsx"),
  `import { ${pascal} } from "@plumbago/ui/${name}"

export default function ${pascal}Demo() {
  return <${pascal} />
}
`,
)
await writeFile(
  join(files.examples, "inside-an-island.tsx"),
  `import { Island } from "@plumbago/ui/island"
import { ${pascal} } from "@plumbago/ui/${name}"

export default function ${pascal}InsideAnIsland() {
  return (
    <Island className="w-full max-w-md">
      <${pascal} />
    </Island>
  )
}
`,
)

console.log(`Created ${name}:
  registry/ui/${name}.tsx
  registry/ui/${name}.json   (write the description)
  apps/docs/src/examples/${name}/   (pick a Lucide icon, write usage and examples)`)
