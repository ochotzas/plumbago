import { skillMarkdown, skillPath } from "../../../../packages/cli/src/skill.ts"
import { CodeBlock } from "./code-block.tsx"
import { DocPage, Prose, Section } from "./doc-page.tsx"
import { guides } from "./nav.ts"
import { siteUrl } from "./page-head.ts"

const inlineLink = "font-semibold text-ink underline decoration-ink-3 underline-offset-4 hover:decoration-ink"

const mcpCommand = ["npx", "-y", "plumbago@latest", "mcp"]

const mcpArgs = JSON.stringify(mcpCommand.slice(1)).replaceAll(",", ", ")

const cursorConfig = `{
  "mcpServers": {
    "plumbago": {
      "command": "npx",
      "args": ${mcpArgs}
    }
  }
}`

const vscodeConfig = `{
  "servers": {
    "plumbago": {
      "type": "stdio",
      "command": "npx",
      "args": ${mcpArgs}
    }
  }
}`

const mcpTools = [
  { name: "list_components", body: "Lists every component with a one-line description, or only those that match a word like sheet or date." },
  { name: "view_component", body: "Shows one component's description, the packages and components it needs, and its full source." },
  { name: "add_components", body: "Copies components into the project, like npx plumbago add, and says which packages are left to install." },
]

const projectRules = `## UI

This project uses Plumbago (${siteUrl}/llms.txt) for its React components.

- Before writing a sheet, menu, select, picker, toast or similar, check \`npx plumbago list\` and add it with \`npx plumbago add <name>\` instead of building one.
- Components live where \`plumbago.json\` says, usually \`src/components/ui\`. They're our code now: change them freely.
- Style with the theme's utilities (\`bg-surface\`, \`text-ink-2\`, \`rounded-lg\`, \`ease-spring\`), not raw colors. Ink carries emphasis, color carries meaning.
- Keep the motion: things appear and leave with a blur fade, popups grow out of their button, and reduced motion only fades.`

const linkTo = (path: string, label: string) => (
  <a href={`${siteUrl}${path}`} className={inlineLink}>
    {label}
  </a>
)

export function AgentsPage() {
  const { title, description } = guides.find((item) => item.path === "/agents") ?? { title: "", description: "" }
  return (
    <DocPage
      title={title}
      description={description}
      toc={[
        { id: "docs-for-agents", title: "Docs for agents" },
        { id: "claude-code-skill", title: "Claude Code skill" },
        { id: "mcp-server", title: "MCP server" },
        { id: "project-rules", title: "Project rules" },
      ]}
    >
      <Section id="docs-for-agents" title="Docs for agents">
        <Prose>
          <p>
            Every page of these docs is also plain Markdown: add <code>.md</code> to its address, like {linkTo("/components/sheet.md", "/components/sheet.md")}.
            Component pages include usage, every example and the full source.
          </p>
          <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-ink-3">
            <li>{linkTo("/llms.txt", "/llms.txt")} is a short summary with a link to every page. Point an agent here first.</li>
            <li>{linkTo("/llms-full.txt", "/llms-full.txt")} is all the docs in one file, for agents that read everything up front.</li>
          </ul>
        </Prose>
      </Section>
      <Section id="claude-code-skill" title="Claude Code skill">
        <Prose>
          <p>
            A skill tells Claude Code how Plumbago works: check what exists, add components instead of writing look-alikes, style with the theme and keep the
            motion. Claude loads it when the work calls for it. Run this in your project:
          </p>
        </Prose>
        <CodeBlock code="npx plumbago skill" language="shell" />
        <Prose>
          <p>
            It writes <code>{skillPath}</code>. Commit it so everyone on the project gets it. Run it again with <code>--overwrite</code> after updating the CLI
            to get the latest version.
          </p>
        </Prose>
        <CodeBlock code={skillMarkdown} language="markdown" fileName={skillPath} collapsible />
      </Section>
      <Section id="mcp-server" title="MCP server">
        <Prose>
          <p>
            MCP lets an agent call tools. The Plumbago server runs on your computer through <code>npx</code>, works offline, and gives the agent three tools:
          </p>
        </Prose>
        <dl className="flex flex-col rounded-lg bg-surface px-5">
          {mcpTools.map((tool) => (
            <div key={tool.name} className="flex flex-col gap-1 border-b border-line py-3.5 last:border-b-0 sm:flex-row sm:gap-6">
              <dt className="shrink-0 font-mono text-[14px] text-ink sm:w-44">{tool.name}</dt>
              <dd className="text-footnote text-ink-2 sm:pt-px">{tool.body}</dd>
            </div>
          ))}
        </dl>
        <Prose>
          <p>Add it to your agent from the project folder, so components land in that project.</p>
        </Prose>
        <Section id="mcp-claude-code" title="Claude Code" level={3}>
          <CodeBlock code={`claude mcp add plumbago -- ${mcpCommand.join(" ")}`} language="shell" />
        </Section>
        <div className="grid min-w-0 gap-8 2xl:grid-cols-2 2xl:gap-6">
          <Section id="mcp-cursor" title="Cursor" level={3}>
            <CodeBlock code={cursorConfig} language="json" fileName=".cursor/mcp.json" className="flex-1" />
          </Section>
          <Section id="mcp-vs-code" title="VS Code" level={3}>
            <CodeBlock code={vscodeConfig} language="json" fileName=".vscode/mcp.json" className="flex-1" />
          </Section>
        </div>
        <Section id="mcp-other" title="Other agents" level={3}>
          <CodeBlock code={mcpCommand.join(" ")} language="shell" />
          <Prose>
            <p>
              Any client that runs MCP servers over standard input and output works. Add <code>--cwd &lt;path&gt;</code> if it doesn't start in your project
              folder.
            </p>
          </Prose>
        </Section>
      </Section>
      <Section id="project-rules" title="Project rules">
        <Prose>
          <p>
            Agents also read a rules file at the root of your project: <code>AGENTS.md</code> for most of them, <code>CLAUDE.md</code> for Claude Code. Paste
            this into yours so every agent knows to use Plumbago.
          </p>
        </Prose>
        <CodeBlock code={projectRules} language="markdown" fileName="AGENTS.md" />
      </Section>
    </DocPage>
  )
}
