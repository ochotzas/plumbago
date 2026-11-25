import { afterEach, beforeAll, describe, expect, test } from "bun:test"
import { existsSync } from "node:fs"
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { fontImport } from "../packages/cli/src/commands/add.ts"
import { run } from "../packages/cli/src/index.ts"
import { stripJsonc } from "../packages/cli/src/project.ts"
import { writeRegistry } from "../scripts/build-registry.ts"

const registryDir = join(import.meta.dir, "../.tmp/registry")
const projects: string[] = []

beforeAll(async () => {
  await writeRegistry(registryDir)
})

afterEach(async () => {
  for (const dir of projects.splice(0)) await rm(dir, { recursive: true, force: true })
})

async function makeProject(options: { alias: boolean; css?: string }) {
  const dir = await mkdtemp(join(tmpdir(), "plumbago-"))
  projects.push(dir)
  await writeFile(
    join(dir, "package.json"),
    JSON.stringify({ name: "app", dependencies: { react: "^19.0.0", "react-dom": "^19.0.0", clsx: "^2.0.0" }, devDependencies: { tailwindcss: "^4.0.0" } }),
  )
  if (options.alias) await writeFile(join(dir, "tsconfig.json"), `{\n  // app config\n  "compilerOptions": { "paths": { "@/*": ["./src/*"] }, },\n}\n`)
  const css = options.css ?? "src/index.css"
  await mkdir(join(dir, css, ".."), { recursive: true })
  await writeFile(join(dir, css), '@import "tailwindcss";\n\nbody { margin: 0; }\n')
  return dir
}

const quiet = async (argv: string[]) => {
  const write = process.stdout.write
  process.stdout.write = (() => true) as typeof process.stdout.write
  try {
    await run(argv)
  } finally {
    process.stdout.write = write
  }
}

describe("init", () => {
  test("writes config, theme and cn, and links the theme into the Tailwind file", async () => {
    const dir = await makeProject({ alias: true })
    await quiet(["init", "--cwd", dir, "--registry", registryDir, "--no-install"])
    const config = JSON.parse(await readFile(join(dir, "plumbago.json"), "utf8"))
    expect(config.paths).toEqual({ ui: "src/components/ui", lib: "src/lib" })
    expect(config.aliases).toEqual({ ui: "@/components/ui", lib: "@/lib" })
    expect(existsSync(join(dir, "src/plumbago.css"))).toBe(true)
    expect(existsSync(join(dir, "src/lib/cn.ts"))).toBe(true)
    const css = await readFile(join(dir, "src/index.css"), "utf8")
    expect(css.split("\n").slice(0, 3)).toEqual([fontImport, '@import "tailwindcss";', '@import "./plumbago.css";'])
    await quiet(["init", "--cwd", dir, "--registry", registryDir, "--no-install", "--force"])
    expect((await readFile(join(dir, "src/index.css"), "utf8")).match(/family=Figtree/g)?.length).toBe(1)
  })

  test("refuses to run twice without --force", async () => {
    const dir = await makeProject({ alias: true })
    await quiet(["init", "--cwd", dir, "--registry", registryDir, "--no-install"])
    expect(quiet(["init", "--cwd", dir, "--registry", registryDir, "--no-install"])).rejects.toThrow("already exists")
  })

  test("explains what to do when there's no Tailwind CSS file", async () => {
    const dir = await makeProject({ alias: true, css: "src/other.css" })
    await writeFile(join(dir, "src/other.css"), "body {}\n")
    expect(quiet(["init", "--cwd", dir, "--registry", registryDir, "--no-install"])).rejects.toThrow("Tailwind")
  })
})

describe("tsconfig detection", () => {
  test("reads the @ alias from Vite's commented tsconfig.app.json", async () => {
    const dir = await makeProject({ alias: false })
    await writeFile(join(dir, "tsconfig.json"), JSON.stringify({ files: [], references: [{ path: "./tsconfig.app.json" }] }))
    await writeFile(
      join(dir, "tsconfig.app.json"),
      `{\n  "compilerOptions": {\n    /* Bundler mode */\n    "moduleResolution": "bundler",\n    "paths": { "@/*": ["./src/*"] },\n    /* Linting */\n    "strict": true, // on\n  },\n  "include": ["src"]\n}\n`,
    )
    await quiet(["init", "--cwd", dir, "--registry", registryDir, "--no-install"])
    const config = JSON.parse(await readFile(join(dir, "plumbago.json"), "utf8"))
    expect(config.aliases).toEqual({ ui: "@/components/ui", lib: "@/lib" })
  })

  test("keeps comment-like text inside strings", () => {
    expect(JSON.parse(stripJsonc('{ "a": "http://x/*y*/", /* gone */ "b": 1, }'))).toEqual({ a: "http://x/*y*/", b: 1 })
  })
})

describe("add", () => {
  test("adds a component with its registry dependencies and rewrites imports to the @ alias", async () => {
    const dir = await makeProject({ alias: true })
    await quiet(["init", "--cwd", dir, "--registry", registryDir, "--no-install"])
    await rm(join(dir, "src/lib/cn.ts"))
    await quiet(["add", "button", "--cwd", dir, "--registry", registryDir, "--no-install"])
    const button = await readFile(join(dir, "src/components/ui/button.tsx"), "utf8")
    expect(button).toContain('from "@/lib/cn"')
    expect(button).not.toContain("@plumbago/")
    expect(existsSync(join(dir, "src/lib/cn.ts"))).toBe(true)
  })

  test("brings a shared lib helper a component imports, with its .tsx extension", async () => {
    const dir = await makeProject({ alias: true })
    await quiet(["init", "--cwd", dir, "--registry", registryDir, "--no-install"])
    await quiet(["add", "stepper", "--cwd", dir, "--registry", registryDir, "--no-install"])
    const stepper = await readFile(join(dir, "src/components/ui/stepper.tsx"), "utf8")
    expect(stepper).toContain('from "@/lib/count-change"')
    expect(existsSync(join(dir, "src/lib/count-change.tsx"))).toBe(true)
  })

  test("uses relative imports when the project has no @ alias", async () => {
    const dir = await makeProject({ alias: false })
    await quiet(["init", "--cwd", dir, "--registry", registryDir, "--no-install"])
    await quiet(["add", "button", "--cwd", dir, "--registry", registryDir, "--no-install"])
    const button = await readFile(join(dir, "src/components/ui/button.tsx"), "utf8")
    expect(button).toContain('from "../../lib/cn"')
  })

  test("keeps local changes unless --overwrite", async () => {
    const dir = await makeProject({ alias: true })
    await quiet(["init", "--cwd", dir, "--registry", registryDir, "--no-install"])
    await quiet(["add", "button", "--cwd", dir, "--registry", registryDir, "--no-install"])
    const path = join(dir, "src/components/ui/button.tsx")
    await writeFile(path, "mine")
    await quiet(["add", "button", "--cwd", dir, "--registry", registryDir, "--no-install"])
    expect(await readFile(path, "utf8")).toBe("mine")
    await quiet(["add", "button", "--cwd", dir, "--registry", registryDir, "--no-install", "--overwrite"])
    expect(await readFile(path, "utf8")).toContain("export function Button")
  })

  test("names an unknown component clearly", async () => {
    const dir = await makeProject({ alias: true })
    await quiet(["init", "--cwd", dir, "--registry", registryDir, "--no-install"])
    expect(quiet(["add", "nope", "--cwd", dir, "--registry", registryDir, "--no-install"])).rejects.toThrow("Not found in the registry: nope")
  })

  test("asks for init first", async () => {
    const dir = await makeProject({ alias: true })
    expect(quiet(["add", "button", "--cwd", dir, "--registry", registryDir])).rejects.toThrow("plumbago init")
  })
})
