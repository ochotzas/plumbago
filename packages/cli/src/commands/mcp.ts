import { createInterface } from "node:readline"
import manifest from "../../package.json" with { type: "json" }
import { CliError, collectOutput, disableColor } from "../output.ts"
import { readConfig } from "../project.ts"
import { readIndex, readItem, registrySource } from "../registry.ts"
import { docsUrl } from "../skill.ts"
import { add } from "./add.ts"

type Request = { jsonrpc: "2.0"; id?: string | number | null; method: string; params?: Record<string, unknown> }
type ToolResult = { content: { type: "text"; text: string }[]; isError?: boolean }

const latestProtocol = "2025-06-18"

const tools = [
  {
    name: "list_components",
    description:
      "List Plumbago components with a one-line description each. Pass a query to keep only those whose name or description mentions it, like 'sheet', 'date' or 'swipe'.",
    inputSchema: { type: "object", properties: { query: { type: "string", description: "Words to look for in names and descriptions." } } },
  },
  {
    name: "view_component",
    description:
      "Show one Plumbago component: its description, the npm packages and other components it needs, and its full source. Usage and examples are at the docs URL it returns.",
    inputSchema: {
      type: "object",
      properties: { name: { type: "string", description: "The component name from list_components, like 'sheet'." } },
      required: ["name"],
    },
  },
  {
    name: "add_components",
    description:
      "Copy Plumbago components and what they depend on into the project, the same as 'npx plumbago add'. The project needs a plumbago.json; if it's missing, run 'npx plumbago init' first. Returns the files written and any npm packages still to install.",
    inputSchema: {
      type: "object",
      properties: {
        names: { type: "array", items: { type: "string" }, description: "Component names, like ['button', 'sheet']." },
        overwrite: { type: "boolean", description: "Replace files that were changed in the project. Only when the user asks for it." },
      },
      required: ["names"],
    },
  },
]

const text = (value: string, isError = false): ToolResult => ({ content: [{ type: "text", text: value }], ...(isError ? { isError: true } : {}) })

async function source(cwd: string, registry: string | undefined) {
  const configured = await readConfig(cwd)
    .then((config) => config.registry)
    .catch(() => undefined)
  return registrySource(registry ?? configured, cwd)
}

async function callTool(name: string, args: Record<string, unknown>, options: { cwd: string; registry?: string }): Promise<ToolResult> {
  if (name === "list_components") {
    const query = typeof args.query === "string" ? args.query.trim().toLowerCase() : ""
    const components = (await readIndex(await source(options.cwd, options.registry))).filter((entry) => entry.type === "ui")
    const words = query.split(/\s+/).filter(Boolean)
    const matches = components.filter((entry) => words.every((word) => `${entry.name} ${entry.title} ${entry.description}`.toLowerCase().includes(word)))
    if (matches.length === 0) return text(`No component matches "${query}". Call list_components without a query to see all ${components.length}.`)
    return text(matches.map((entry) => `${entry.name}: ${entry.description}`).join("\n"))
  }
  if (name === "view_component") {
    const componentName = typeof args.name === "string" ? args.name : ""
    const item = await readItem(await source(options.cwd, options.registry), componentName)
    const lines = [
      `# ${item.title}`,
      item.description,
      `Docs with usage and examples: ${docsUrl}/components/${item.name}.md`,
      `Add it: npx plumbago add ${item.name}`,
      `Other components it brings: ${item.registryDependencies.join(", ") || "none"}`,
      `npm packages: ${item.dependencies.join(", ") || "none"}`,
      ...item.files.map((file) => `\n## ${file.path}\n\n\`\`\`tsx\n${file.content.trimEnd()}\n\`\`\``),
    ]
    return text(lines.join("\n"))
  }
  if (name === "add_components") {
    const names = Array.isArray(args.names) ? args.names.filter((value): value is string => typeof value === "string") : []
    if (names.length === 0) return text("Name at least one component, like ['button'].", true)
    const lines = await collectOutput(() => add(names, { cwd: options.cwd, registry: options.registry, overwrite: args.overwrite === true, install: false }))
    return text(lines.join("\n").trim() || "Everything was already up to date.")
  }
  return text(`Unknown tool "${name}".`, true)
}

async function answer(request: Request, options: { cwd: string; registry?: string }) {
  if (request.method === "initialize") {
    const requested = request.params?.protocolVersion
    return {
      protocolVersion: typeof requested === "string" ? requested : latestProtocol,
      capabilities: { tools: {} },
      serverInfo: { name: "plumbago", version: manifest.version },
      instructions: `Plumbago copies React components into this project. Use list_components to find one, view_component to read it, and add_components to copy it in. Docs for agents: ${docsUrl}/llms.txt`,
    }
  }
  if (request.method === "ping") return {}
  if (request.method === "tools/list") return { tools }
  if (request.method === "tools/call") {
    const name = typeof request.params?.name === "string" ? request.params.name : ""
    const args = (request.params?.arguments ?? {}) as Record<string, unknown>
    try {
      return await callTool(name, args, options)
    } catch (error) {
      if (error instanceof CliError) return text(error.message, true)
      throw error
    }
  }
  throw Object.assign(new Error(`Method not found: ${request.method}`), { code: -32601 })
}

export function mcp(options: { cwd: string; registry?: string; input?: NodeJS.ReadableStream; output?: NodeJS.WritableStream }) {
  disableColor()
  const input = options.input ?? process.stdin
  const output = options.output ?? process.stdout
  const send = (message: object) => {
    output.write(`${JSON.stringify({ jsonrpc: "2.0", ...message })}\n`)
  }
  const lines = createInterface({ input, crlfDelay: Number.POSITIVE_INFINITY })
  const pending: Promise<void>[] = []
  lines.on("line", (line) => {
    if (!line.trim()) return
    let request: Request
    try {
      request = JSON.parse(line) as Request
    } catch {
      send({ id: null, error: { code: -32700, message: "Parse error" } })
      return
    }
    if (request.id === undefined || request.id === null) return
    const id = request.id
    pending.push(
      answer(request, options).then(
        (result) => send({ id, result }),
        (error: Error & { code?: number }) => send({ id, error: { code: error.code ?? -32603, message: error.message } }),
      ),
    )
  })
  return new Promise<void>((resolve) => {
    lines.on("close", () => {
      Promise.all(pending).then(() => resolve())
    })
  })
}
