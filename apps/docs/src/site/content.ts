import type { LucideIcon } from "lucide-react"
import type { ComponentType } from "react"

type Meta = { title: string; description: string }
type ExampleIndex = { icon: LucideIcon; aliases?: string[]; usage: string; examples: string[] }

const metas = import.meta.glob<Meta>("../../../../registry/ui/*.json", { eager: true, import: "default" })
const sources = import.meta.glob<string>("../../../../registry/ui/*.tsx", { eager: true, query: "?raw", import: "default" })
const indexes = import.meta.glob<ExampleIndex>("../examples/*/index.ts", { eager: true })
const exampleComponents = import.meta.glob<ComponentType>("../examples/*/*.tsx", { eager: true, import: "default" })
const exampleSources = import.meta.glob<string>("../examples/*/*.tsx", { eager: true, query: "?raw", import: "default" })

export type Example = {
  slug: string
  title: string
  Component: ComponentType
  code: string
}

export type BaseUiPart = { name: string; href: string }

export type DocsComponent = {
  name: string
  title: string
  description: string
  path: string
  icon: LucideIcon | null
  aliases: string[]
  usage: string
  source: string
  packages: string[]
  registryDependencies: string[]
  baseUiParts: BaseUiPart[]
  examples: Example[]
}

const bundledWithReact = new Set(["react", "react-dom", "react/jsx-runtime"])

const fileNameOf = (path: string) =>
  path
    .split("/")
    .at(-1)
    ?.replace(/\.(json|tsx|ts)$/, "") ?? path

const folderOf = (path: string) => path.split("/").at(-2) ?? ""

const importsOf = (code: string) => [...code.matchAll(/(?:from|import)\s+["']([^"']+)["']/g)].map((match) => match[1] ?? "")

const packageNameOf = (specifier: string) => {
  const parts = specifier.split("/")
  return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : (parts[0] ?? specifier)
}

const titleOf = (slug: string) => {
  const words = slug.replaceAll("-", " ")
  return words.charAt(0).toUpperCase() + words.slice(1)
}

export const displayCode = (code: string) => code.replaceAll("@plumbago/ui/", "@/components/ui/").replaceAll("@plumbago/lib/", "@/lib/").trimEnd()

function examplesFor(name: string, order: string[]): Example[] {
  return order.flatMap((slug) => {
    const key = `../examples/${name}/${slug}.tsx`
    const Component = exampleComponents[key]
    const code = exampleSources[key]
    if (!Component || code === undefined) return []
    return [{ slug, title: slug === "demo" ? "Preview" : titleOf(slug), Component, code: displayCode(code) }]
  })
}

function componentFrom(metaPath: string, meta: Meta): DocsComponent {
  const name = fileNameOf(metaPath)
  const source = sources[metaPath.replace(/\.json$/, ".tsx")] ?? ""
  const index = Object.entries(indexes).find(([path]) => folderOf(path) === name)?.[1]
  const imports = importsOf(source)
  const external = imports.filter((specifier) => !specifier.startsWith("@plumbago/") && !bundledWithReact.has(specifier))
  return {
    name,
    ...meta,
    path: `/components/${name}`,
    icon: index?.icon ?? null,
    aliases: index?.aliases ?? [],
    usage: displayCode(index?.usage ?? ""),
    source: displayCode(source),
    packages: [...new Set(external.map(packageNameOf))].sort(),
    registryDependencies: [...new Set(imports.filter((specifier) => specifier.startsWith("@plumbago/")).map(fileNameOf))],
    baseUiParts: [...new Set(external.filter((specifier) => specifier.startsWith("@base-ui/react/")).map(fileNameOf))].map((part) => ({
      name: titleOf(part),
      href: `https://base-ui.com/react/components/${part}`,
    })),
    examples: examplesFor(name, index?.examples ?? []),
  }
}

export const components: DocsComponent[] = Object.entries(metas)
  .map(([path, meta]) => componentFrom(path, meta))
  .sort((a, b) => a.title.localeCompare(b.title))

export const componentNamed = (name: string) => components.find((component) => component.name === name)
