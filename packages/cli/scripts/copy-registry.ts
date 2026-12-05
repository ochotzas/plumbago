import { copyFile, cp, rm } from "node:fs/promises"
import { join } from "node:path"

const root = join(import.meta.dir, "../../..")
const packageDir = join(import.meta.dir, "..")
const to = join(packageDir, "dist/registry")
await rm(to, { recursive: true, force: true })
await cp(join(root, "apps/docs/public/r"), to, { recursive: true })
for (const file of ["LICENSE", "NOTICE"]) await copyFile(join(root, file), join(packageDir, file))
console.log(`Bundled registry into ${to}`)
