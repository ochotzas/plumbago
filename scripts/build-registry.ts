import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises"
import { basename, extname, join } from "node:path"

export type RegistryFileType = "ui" | "lib" | "style"

export type RegistryFile = {
  path: string
  type: RegistryFileType
  content: string
}

export type RegistryItem = {
  name: string
  type: RegistryFileType
  title: string
  description: string
  dependencies: string[]
  registryDependencies: string[]
  files: RegistryFile[]
}

export type RegistryIndexEntry = Omit<RegistryItem, "files">

const rootDir = join(import.meta.dir, "..")
const sourceDir = join(rootDir, "registry")
const sources: { folder: string; type: RegistryFileType; extensions: string[] }[] = [
  { folder: "lib", type: "lib", extensions: [".ts", ".tsx"] },
  { folder: "ui", type: "ui", extensions: [".tsx", ".ts"] },
  { folder: "styles", type: "style", extensions: [".css"] },
]
const bundledWithReact = new Set(["react", "react-dom", "react/jsx-runtime"])

async function pinnedVersions() {
  const manifest = JSON.parse(await readFile(join(rootDir, "package.json"), "utf8"))
  return { ...manifest.dependencies, ...manifest.devDependencies } as Record<string, string>
}

function packageNameOf(specifier: string) {
  const parts = specifier.split("/")
  return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : (parts[0] ?? specifier)
}

function importsOf(content: string) {
  return [...content.matchAll(/(?:from|import)\s+["']([^"']+)["']/g)].map((match) => match[1] ?? "")
}

async function readMeta(folder: string, name: string) {
  const metaPath = join(sourceDir, folder, `${name}.json`)
  const meta = JSON.parse(
    await readFile(metaPath, "utf8").catch(() => {
      throw new Error(`Missing ${metaPath} with a title and description for "${name}".`)
    }),
  )
  if (typeof meta.title !== "string" || typeof meta.description !== "string") {
    throw new Error(`${metaPath} needs a string title and description.`)
  }
  return meta as { title: string; description: string }
}

export async function buildRegistry(): Promise<RegistryItem[]> {
  const versions = await pinnedVersions()
  const items: RegistryItem[] = []
  for (const source of sources) {
    const entries = (await readdir(join(sourceDir, source.folder))).filter((file) => source.extensions.includes(extname(file))).sort()
    for (const file of entries) {
      const name = source.type === "style" ? "theme" : basename(file, extname(file))
      const content = await readFile(join(sourceDir, source.folder, file), "utf8")
      const dependencies = new Set<string>()
      const registryDependencies = new Set<string>()
      for (const specifier of importsOf(content)) {
        if (specifier.startsWith("url(") || specifier.startsWith("http")) continue
        if (specifier.startsWith("@plumbago/")) {
          const target = specifier.split("/").at(-1) ?? ""
          if (target !== name) registryDependencies.add(target)
          continue
        }
        if (specifier.startsWith(".")) throw new Error(`${source.folder}/${file} uses a relative import "${specifier}". Use @plumbago/ui/* or @plumbago/lib/*.`)
        if (source.type === "style" || bundledWithReact.has(specifier)) continue
        const pkg = packageNameOf(specifier)
        if (bundledWithReact.has(pkg)) continue
        const version = versions[pkg]
        if (!version) throw new Error(`${source.folder}/${file} imports "${pkg}", which is not pinned in the root package.json.`)
        dependencies.add(`${pkg}@${version}`)
      }
      const meta = await readMeta(source.folder, basename(file, extname(file)))
      items.push({
        name,
        type: source.type,
        title: meta.title,
        description: meta.description,
        dependencies: [...dependencies].sort(),
        registryDependencies: [...registryDependencies].sort(),
        files: [{ path: file, type: source.type, content }],
      })
    }
  }
  const names = new Set(items.map((item) => item.name))
  for (const item of items) {
    for (const dependency of item.registryDependencies) {
      if (!names.has(dependency)) throw new Error(`"${item.name}" depends on "${dependency}", which is not in the registry.`)
    }
  }
  return items
}

export async function writeRegistry(outDir: string) {
  const items = await buildRegistry()
  await rm(outDir, { recursive: true, force: true })
  await mkdir(outDir, { recursive: true })
  for (const item of items) await writeFile(join(outDir, `${item.name}.json`), `${JSON.stringify(item, null, 2)}\n`)
  const index: RegistryIndexEntry[] = items.map(({ files: _files, ...entry }) => entry)
  await writeFile(join(outDir, "index.json"), `${JSON.stringify(index, null, 2)}\n`)
  return items
}

if (import.meta.main) {
  const items = await writeRegistry(join(rootDir, "apps/docs/public/r"))
  console.log(`Built ${items.length} registry items: ${items.map((item) => item.name).join(", ")}`)
}
