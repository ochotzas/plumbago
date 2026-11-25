import { copyFile } from "node:fs/promises"
import { join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"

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
      await copyFile(join(outDir, "index.html"), join(outDir, "404.html"))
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
