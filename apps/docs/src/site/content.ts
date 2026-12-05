import type { LucideIcon } from "lucide-react"
import { type ComponentType, type LazyExoticComponent, lazy } from "react"

type Meta = { title: string; description: string }
type ExampleIndex = { icon: LucideIcon; aliases?: string[]; usage: string; examples: string[]; titles?: Record<string, string> }

const metas = import.meta.glob<Meta>("../../../../registry/ui/*.json", { eager: true, import: "default" })
const sources = import.meta.glob<string>("../../../../registry/ui/*.tsx", { query: "?raw", import: "default" })
const indexes = import.meta.glob<ExampleIndex>("../examples/*/index.ts", { eager: true })
const exampleComponents = import.meta.glob<ComponentType>("../examples/*/*.tsx", { import: "default" })
const exampleSources = import.meta.glob<string>("../examples/*/*.tsx", { query: "?raw", import: "default" })

export type Example = {
  slug: string
  title: string
  Component: ComponentType
  code: string
}

export type BaseUiPart = { name: string; href: string }

export type ExampleSummary = { slug: string; title: string }

export type ComponentSummary = {
  name: string
  title: string
  description: string
  path: string
  icon: LucideIcon | null
  aliases: string[]
  usage: string
  examples: ExampleSummary[]
}

export type DocsComponent = ComponentSummary & {
  source: string
  packages: string[]
  registryDependencies: string[]
  baseUiParts: BaseUiPart[]
  loadedExamples: Example[]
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

async function loadExamples(name: string, summaries: ExampleSummary[]): Promise<Example[]> {
  const loaded = await Promise.all(
    summaries.map(async (summary) => {
      const key = `../examples/${name}/${summary.slug}.tsx`
      const loadComponent = exampleComponents[key]
      const loadCode = exampleSources[key]
      if (!loadComponent || !loadCode) return null
      const [Component, code] = await Promise.all([loadComponent(), loadCode()])
      return { ...summary, Component, code: displayCode(code) }
    }),
  )
  return loaded.filter((example): example is Example => example !== null)
}

function summaryFrom(metaPath: string, meta: Meta): ComponentSummary {
  const name = fileNameOf(metaPath)
  const index = Object.entries(indexes).find(([path]) => folderOf(path) === name)?.[1]
  return {
    name,
    ...meta,
    path: `/components/${name}`,
    icon: index?.icon ?? null,
    aliases: index?.aliases ?? [],
    usage: displayCode(index?.usage ?? ""),
    examples: (index?.examples ?? []).map((slug) => ({ slug, title: slug === "demo" ? "Preview" : (index?.titles?.[slug] ?? titleOf(slug)) })),
  }
}

const baseUiUtilities = new Set(["merge-props", "use-render", "csp-provider", "direction-provider"])

async function loadDetails(summary: ComponentSummary): Promise<DocsComponent> {
  const [source, loadedExamples] = await Promise.all([
    sources[`../../../../registry/ui/${summary.name}.tsx`]?.() ?? Promise.resolve(""),
    loadExamples(summary.name, summary.examples),
  ])
  const imports = importsOf(source)
  const external = imports.filter((specifier) => !specifier.startsWith("@plumbago/") && !bundledWithReact.has(specifier))
  return {
    ...summary,
    source: displayCode(source),
    packages: [...new Set(external.map(packageNameOf))].sort(),
    registryDependencies: [...new Set(imports.filter((specifier) => specifier.startsWith("@plumbago/")).map(fileNameOf))],
    baseUiParts: [...new Set(external.filter((specifier) => specifier.startsWith("@base-ui/react/")).map(fileNameOf))].map((part) => ({
      name: titleOf(part),
      href: `https://base-ui.com/react/${baseUiUtilities.has(part) ? "utils" : "components"}/${part}`,
    })),
    loadedExamples,
  }
}

export const components: ComponentSummary[] = Object.entries(metas)
  .map(([path, meta]) => summaryFrom(path, meta))
  .sort((a, b) => a.title.localeCompare(b.title))

export const componentNamed = (name: string) => components.find((component) => component.name === name)

const loading = new Map<string, Promise<DocsComponent>>()

export function loadComponent(summary: ComponentSummary) {
  const cached = loading.get(summary.name)
  if (cached) return cached
  const promise = loadDetails(summary)
  promise.then(
    (value) => Object.assign(promise, { status: "fulfilled", value }),
    (reason) => Object.assign(promise, { status: "rejected", reason }),
  )
  loading.set(summary.name, promise)
  return promise
}

const previews = new Map<string, LazyExoticComponent<ComponentType> | null>()

export function previewComponent(name: string, slug: string) {
  const key = `../examples/${name}/${slug}.tsx`
  const cached = previews.get(key)
  if (cached !== undefined) return cached
  const load = exampleComponents[key]
  const preview = load ? lazy(async () => ({ default: await load() })) : null
  previews.set(key, preview)
  return preview
}
