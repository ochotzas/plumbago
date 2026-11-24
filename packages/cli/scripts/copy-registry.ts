import { cp, rm } from "node:fs/promises"
import { join } from "node:path"

const from = join(import.meta.dir, "../../../apps/docs/public/r")
const to = join(import.meta.dir, "../dist/registry")
await rm(to, { recursive: true, force: true })
await cp(from, to, { recursive: true })
console.log(`Bundled registry into ${to}`)
