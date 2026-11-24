import { fileURLToPath } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

const registry = fileURLToPath(new URL("../../registry", import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: /^@plumbago\/ui\/(.*)$/, replacement: `${registry}/ui/$1` },
      { find: /^@plumbago\/lib\/(.*)$/, replacement: `${registry}/lib/$1` },
    ],
  },
})
