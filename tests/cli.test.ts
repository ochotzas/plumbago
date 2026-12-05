import { afterEach, beforeAll, describe, expect, test } from "bun:test"
import { existsSync } from "node:fs"
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { run } from "../packages/cli/src/index.ts"
import { decodePreset, defaultPreset, fontImport } from "../packages/cli/src/presets.ts"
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
    expect(css.split("\n").slice(0, 3)).toEqual([fontImport(defaultPreset) ?? "", '@import "tailwindcss";', '@import "./plumbago.css";'])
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

describe("presets", () => {
  test("init --preset writes the preset's tokens, remembers the code and imports its font", async () => {
    const dir = await makeProject({ alias: true })
    await quiet(["init", "--cwd", dir, "--registry", registryDir, "--no-install", "--preset", "a2222"])
    const config = JSON.parse(await readFile(join(dir, "plumbago.json"), "utf8"))
    expect(config.preset).toBe("a2222")
    const theme = await readFile(join(dir, "src/plumbago.css"), "utf8")
    const preset = decodePreset("a2222")
    expect(theme).toContain(`--pb-accent: ${preset?.accent.light?.accent};`)
    expect(theme).toContain(`--pb-bg: ${preset?.tone.light.bg};`)
    expect(theme).toContain("--pb-radius-lg: calc(28px * var(--pb-corner-scale));")
    expect(theme).toContain('--pb-font: "Geist"')
    const css = await readFile(join(dir, "src/index.css"), "utf8")
    expect(css).toContain("family=Geist")
    expect(css).not.toContain("family=Figtree")
  })

  test("apply restyles an existing theme in place and swaps the font import", async () => {
    const dir = await makeProject({ alias: true })
    await quiet(["init", "--cwd", dir, "--registry", registryDir, "--no-install"])
    const themePath = join(dir, "src/plumbago.css")
    await writeFile(themePath, `${await readFile(themePath, "utf8")}\n.my-own-rule { color: red; }\n`)
    await quiet(["apply", "a1013", "--cwd", dir])
    const theme = await readFile(themePath, "utf8")
    const preset = decodePreset("a1013")
    expect(theme).toContain(`--pb-accent: ${preset?.accent.light?.accent};`)
    expect(theme).toContain(`--pb-accent: ${preset?.accent.dark?.accent};`)
    expect(theme).toContain(".my-own-rule { color: red; }")
    expect(theme).toContain("--pb-font: -apple-system")
    const css = await readFile(join(dir, "src/index.css"), "utf8")
    expect(css).not.toContain("fonts.googleapis.com")
    expect(JSON.parse(await readFile(join(dir, "plumbago.json"), "utf8")).preset).toBe("a1013")
    await quiet(["apply", "a0000", "--cwd", dir])
    expect(await readFile(join(dir, "src/index.css"), "utf8")).toContain("family=Figtree")
  })

  test("adding the theme again keeps the project's preset", async () => {
    const dir = await makeProject({ alias: true })
    await quiet(["init", "--cwd", dir, "--registry", registryDir, "--no-install", "--preset", "a3100"])
    await quiet(["add", "theme", "--cwd", dir, "--registry", registryDir, "--no-install", "--overwrite"])
    expect(await readFile(join(dir, "src/plumbago.css"), "utf8")).toContain(`--pb-accent: ${decodePreset("a3100")?.accent.light?.accent};`)
  })

  test("a full preset sets a custom accent, heading font, compact density and glass menus", async () => {
    const dir = await makeProject({ alias: true })
    await quiet(["init", "--cwd", dir, "--registry", registryDir, "--no-install", "--preset", "bz0021113d8b6e"])
    const theme = await readFile(join(dir, "src/plumbago.css"), "utf8")
    const preset = decodePreset("bz0021113d8b6e")
    expect(preset?.accent.hex).toBe("#3d8b6e")
    expect(theme).toContain('--pb-font-heading: "Fraunces"')
    expect(theme).toContain("--pb-row-min: 44px;")
    expect(theme).toContain("--pb-island-pad: 16px;")
    expect(theme).toContain("--pb-popup-blur: 24px;")
    expect(theme).toContain("--pb-popup-fill: color-mix(")
    expect(theme).toContain("--pb-ink-2: var(--pb-ink);")
    const css = await readFile(join(dir, "src/index.css"), "utf8")
    expect(css).toContain("family=Geist:wght@400;500;600;700&family=Fraunces")
  })

  test("names a bad preset code clearly", async () => {
    const dir = await makeProject({ alias: true })
    await expect(quiet(["init", "--cwd", dir, "--registry", registryDir, "--no-install", "--preset", "nope"])).rejects.toThrow(
      '"nope" isn\'t a Plumbago preset code',
    )
    await quiet(["init", "--cwd", dir, "--registry", registryDir, "--no-install"])
    await expect(quiet(["apply", "a99", "--cwd", dir])).rejects.toThrow("isn't a Plumbago preset code")
  })
})

describe("skill", () => {
  test("writes the Claude Code skill and keeps a changed copy unless --overwrite", async () => {
    const dir = await makeProject({ alias: true })
    const path = join(dir, ".claude/skills/plumbago/SKILL.md")
    await quiet(["skill", "--cwd", dir])
    const written = await readFile(path, "utf8")
    expect(written.startsWith("---\nname: plumbago\n")).toBe(true)
    await writeFile(path, "mine")
    await quiet(["skill", "--cwd", dir])
    expect(await readFile(path, "utf8")).toBe("mine")
    await quiet(["skill", "--cwd", dir, "--overwrite"])
    expect(await readFile(path, "utf8")).toBe(written)
  })
})

describe("mcp", () => {
  async function session(dir: string, requests: object[]) {
    const { PassThrough } = await import("node:stream")
    const { mcp } = await import("../packages/cli/src/commands/mcp.ts")
    const input = new PassThrough()
    const output = new PassThrough()
    const chunks: string[] = []
    output.on("data", (chunk) => chunks.push(String(chunk)))
    const done = mcp({ cwd: dir, registry: registryDir, input, output })
    for (const request of requests) input.write(`${JSON.stringify({ jsonrpc: "2.0", ...request })}\n`)
    input.end()
    await done
    const replies = chunks
      .join("")
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line))
    return new Map(replies.map((reply) => [reply.id, reply]))
  }

  test("answers initialize, lists its tools, finds, shows and adds components", async () => {
    const dir = await makeProject({ alias: true })
    await quiet(["init", "--cwd", dir, "--registry", registryDir, "--no-install"])
    const replies = await session(dir, [
      { id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "test", version: "1" } } },
      { method: "notifications/initialized" },
      { id: 2, method: "tools/list" },
      { id: 3, method: "tools/call", params: { name: "list_components", arguments: { query: "sheet" } } },
      { id: 4, method: "tools/call", params: { name: "view_component", arguments: { name: "switch" } } },
      { id: 5, method: "tools/call", params: { name: "add_components", arguments: { names: ["switch"] } } },
      { id: 6, method: "tools/call", params: { name: "view_component", arguments: { name: "nope" } } },
      { id: 7, method: "nope" },
    ])
    expect(replies.get(1).result.serverInfo.name).toBe("plumbago")
    expect(replies.get(2).result.tools.map((tool: { name: string }) => tool.name)).toEqual(["list_components", "view_component", "add_components"])
    expect(replies.get(3).result.content[0].text).toContain("sheet: ")
    expect(replies.get(4).result.content[0].text).toContain("export function Switch")
    expect(replies.get(5).result.content[0].text).toContain("switch.tsx")
    expect(existsSync(join(dir, "src/components/ui/switch.tsx"))).toBe(true)
    expect(replies.get(6).result.isError).toBe(true)
    expect(replies.get(7).error.code).toBe(-32601)
    expect(replies.size).toBe(7)
  })
})
