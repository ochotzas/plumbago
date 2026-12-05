import { mkdir, readdir, readFile, writeFile } from "node:fs/promises"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { createServer, defineConfig, type Plugin, type ResolvedConfig, type ViteDevServer } from "vite"
import { type ComponentText, headHtml, pageHead, siteUrl, stripHead } from "./src/site/page-head.ts"
import { guidePaths } from "./src/site/page-paths.ts"

const registry = fileURLToPath(new URL("../../registry", import.meta.url))

const registryAliases = [
  { find: /^@plumbago\/ui\/(.*)$/, replacement: `${registry}/ui/$1` },
  { find: /^@plumbago\/lib\/(.*)$/, replacement: `${registry}/lib/$1` },
]

async function registryComponents() {
  const files = (await readdir(join(registry, "ui"))).filter((file) => file.endsWith(".json")).sort()
  return Promise.all(
    files.map(async (file): Promise<ComponentText> => {
      const meta = JSON.parse(await readFile(join(registry, "ui", file), "utf8"))
      return { name: file.slice(0, -".json".length), title: meta.title, description: meta.description }
    }),
  )
}

const escapeText = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")

function crawlerContent(path: string, components: ComponentText[], componentNamed: (name: string) => ComponentText | undefined) {
  const head = pageHead(path, componentNamed)
  const links = [
    ...guidePaths.map((guidePath) => ({ path: guidePath, title: pageHead(guidePath, componentNamed).title })),
    ...components.map((component) => ({ path: `/components/${component.name}`, title: component.title })),
  ]
  const list = links.map((link) => `<li><a href="${link.path}">${escapeText(link.title)}</a></li>`).join("")
  return `<noscript><main><h1>${escapeText(head.title)}</h1><p>${escapeText(head.description)}</p><nav><ul>${list}</ul></nav></main></noscript>`
}

function withPage(html: string, path: string, components: ComponentText[], componentNamed: (name: string) => ComponentText | undefined) {
  return stripHead(html)
    .replace(/<noscript>[\s\S]*?<\/noscript>/, "")
    .replace("</head>", `  ${headHtml(pageHead(path, componentNamed))}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root"></div>\n    ${crawlerContent(path, components, componentNamed)}`)
}

type MarkdownModule = typeof import("./src/markdown/pages.tsx")

async function markdownFiles(server: ViteDevServer) {
  const markdown = (await server.ssrLoadModule("/src/markdown/pages.tsx")) as MarkdownModule
  const pages = await markdown.markdownPages()
  return new Map<string, string>([
    ...pages.map((page): [string, string] => [page.file, page.markdown]),
    ["llms.txt", markdown.llmsText()],
    ["llms-full.txt", markdown.llmsFullText(pages)],
  ])
}

function staticPages(): Plugin {
  let outDir = "dist"
  let building = false
  let config: ResolvedConfig
  return {
    name: "static-pages",
    configResolved(resolvedConfig) {
      config = resolvedConfig
      outDir = resolve(config.root, config.build.outDir)
      building = config.command === "build"
    },
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const file = decodeURIComponent((request.url ?? "").split("?")[0] ?? "").slice(1)
        if (!file.endsWith(".md") && file !== "llms.txt" && file !== "llms-full.txt") return next()
        const text = (await markdownFiles(server)).get(file)
        if (text === undefined) return next()
        response.setHeader("Content-Type", `${file.endsWith(".md") ? "text/markdown" : "text/plain"}; charset=utf-8`)
        response.end(text)
      })
    },
    async transformIndexHtml(html) {
      const components = await registryComponents()
      const componentNamed = (name: string) => components.find((component) => component.name === name)
      return withPage(html, "/", components, componentNamed)
    },
    async closeBundle() {
      if (!building) return
      const components = await registryComponents()
      const componentNamed = (name: string) => components.find((component) => component.name === name)
      const index = await readFile(join(outDir, "index.html"), "utf8")
      await writeFile(join(outDir, "404.html"), withPage(index, "/404", components, componentNamed))
      const pagePaths = [...guidePaths, ...components.map((component) => `/components/${component.name}`)]
      for (const path of pagePaths.filter((pagePath) => pagePath !== "/")) {
        const page = join(outDir, `${path}.html`)
        await mkdir(dirname(page), { recursive: true })
        await writeFile(page, withPage(index, path, components, componentNamed))
      }
      const server = await createServer({
        configFile: false,
        root: config.root,
        plugins: [react()],
        resolve: { alias: registryAliases },
        server: { middlewareMode: true, hmr: false, ws: false },
        appType: "custom",
        logLevel: "error",
      })
      try {
        for (const [file, text] of await markdownFiles(server)) {
          await mkdir(dirname(join(outDir, file)), { recursive: true })
          await writeFile(join(outDir, file), text)
        }
      } finally {
        await server.close()
      }
      const urls = pagePaths.map((path) => `  <url><loc>${path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`}</loc></url>`).join("\n")
      await writeFile(
        join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticPages()],
  server: { host: true },
  preview: { host: true },
  resolve: { alias: registryAliases },
})
