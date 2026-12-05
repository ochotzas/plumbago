import { copyFile, mkdir, readdir } from "node:fs/promises"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"
import { guidePaths } from "./src/site/page-paths.ts"

const registry = fileURLToPath(new URL("../../registry", import.meta.url))

function pageLinksOnStaticHosts(): Plugin {
  let outDir = "dist"
  return {
    name: "page-links-on-static-hosts",
    apply: "build",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      const index = join(outDir, "index.html")
      await copyFile(index, join(outDir, "404.html"))
      const componentNames = (await readdir(join(registry, "ui"))).filter((file) => file.endsWith(".json")).map((file) => file.slice(0, -".json".length))
      const pagePaths = [...guidePaths.filter((path) => path !== "/"), ...componentNames.map((name) => `/components/${name}`)]
      for (const path of pagePaths) {
        const page = join(outDir, `${path}.html`)
        await mkdir(dirname(page), { recursive: true })
        await copyFile(index, page)
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), pageLinksOnStaticHosts()],
  server: { host: true },
  preview: { host: true },
  resolve: {
    alias: [
      { find: /^@plumbago\/ui\/(.*)$/, replacement: `${registry}/ui/$1` },
      { find: /^@plumbago\/lib\/(.*)$/, replacement: `${registry}/lib/$1` },
    ],
  },
})
