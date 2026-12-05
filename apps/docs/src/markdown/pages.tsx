import { gfm } from "@truto/turndown-plugin-gfm"
import type { ComponentType } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import TurndownService from "turndown"
import cliPackage from "../../../../packages/cli/package.json"
import { AgentsPage } from "../site/agents.tsx"
import { ChangelogPage } from "../site/changelog.tsx"
import { components, type DocsComponent, loadComponent } from "../site/content.ts"
import { CliPage, InstallationPage, ThemingPage } from "../site/guides.tsx"
import { guides } from "../site/nav.ts"
import { markdownUrl, pageHead, siteUrl } from "../site/page-head.ts"
import { PrivacyPage } from "../site/privacy.tsx"

export type MarkdownPage = { path: string; file: string; title: string; description: string; markdown: string; overview: string }

const markdownFile = (path: string) => `${path === "/" ? "index" : path.slice(1)}.md`

const componentNamed = (name: string) => components.find((component) => component.name === name)
const headOf = (path: string) => pageHead(path, componentNamed)

function converter() {
  const turndown = new TurndownService({ headingStyle: "atx", codeBlockStyle: "fenced", bulletListMarker: "-" })
  turndown.use(gfm)
  const dropped = new Set(["NAV", "ASIDE", "BUTTON", "SVG", "SCRIPT", "STYLE"])
  turndown.remove((node) => dropped.has(node.nodeName.toUpperCase()))
  turndown.addRule("listItem", {
    filter: "li",
    replacement: (content, node) => {
      const parent = node.parentNode as HTMLElement | null
      const marker = parent?.nodeName === "OL" ? `${Array.prototype.indexOf.call(parent.children, node) + 1}. ` : "- "
      const body = content.trim().replace(/\n/g, `\n${" ".repeat(marker.length)}`)
      return `${marker}${body}${node.nextSibling ? "\n" : ""}`
    },
  })
  turndown.addRule("hidden", {
    filter: (node) => node.getAttribute?.("aria-hidden") === "true" || node.hasAttribute?.("data-markdown-skip"),
    replacement: () => "",
  })
  turndown.addRule("codeBlock", {
    filter: (node) => node.nodeName === "PRE",
    replacement: (_content, node) => {
      const language = (node as HTMLElement).getAttribute("data-language") ?? ""
      return `\n\n\`\`\`${language}\n${(node.textContent ?? "").replace(/\n$/, "")}\n\`\`\`\n\n`
    },
  })
  turndown.addRule("emptyOrAnchorLink", {
    filter: (node) => node.nodeName === "A" && (!(node.textContent ?? "").trim() || (node.getAttribute("href") ?? "").startsWith("#")),
    replacement: (content) => content,
  })
  turndown.addRule("term", {
    filter: "dt",
    replacement: (_content, node) => {
      const term = (node.textContent ?? "").trim()
      return `\n- ${term.startsWith("-") ? `\`${term}\`` : `**${term}**`}`
    },
  })
  turndown.addRule("definition", {
    filter: "dd",
    replacement: (content) => `: ${content.trim()}\n`,
  })
  turndown.addRule("siteLink", {
    filter: (node) => node.nodeName === "A" && (node.getAttribute("href") ?? "").startsWith("/"),
    replacement: (content, node) => {
      const [path = "/", hash] = ((node as HTMLElement).getAttribute("href") ?? "/").split("#")
      return `[${content}](${markdownUrl(path)}${hash ? `#${hash}` : ""})`
    },
  })
  return turndown
}

function guideMarkdown(path: string, Page: ComponentType) {
  const head = headOf(path)
  const html = renderToStaticMarkup(<Page />)
  const body = converter()
    .turndown(html)
    .replace(/^# .*\n+/, "")
    .replace(/\[\]\([^)]*\)/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
  return `# ${head.title.replace(/ · Plumbago$/, "")}\n\n${body}\n`
}

const fence = (code: string, language: string) => `\`\`\`${language}\n${code.trim()}\n\`\`\``

function componentMarkdown(component: DocsComponent, withSource: boolean) {
  const parts = [
    `# ${component.title}`,
    `> ${component.description}`,
    `Docs: ${siteUrl}${component.path}`,
    "## Installation",
    fence(`npx plumbago add ${component.name}`, "sh"),
    `This copies \`components/ui/${component.name}.tsx\` into your project${
      component.registryDependencies.length > 0 ? `, along with ${component.registryDependencies.map((name) => `\`${name}\``).join(", ")}` : ""
    }${component.packages.length > 0 ? `, and installs ${component.packages.map((name) => `\`${name}\``).join(", ")}` : ""}.`,
  ]
  if (component.usage) parts.push("## Usage", fence(component.usage, "tsx"))
  if (component.loadedExamples.length > 0) {
    parts.push("## Examples")
    for (const example of component.loadedExamples) parts.push(`### ${example.title}`, fence(example.code, "tsx"))
  }
  if (component.baseUiParts.length > 0) {
    parts.push(
      "## Built on Base UI",
      `${component.title} wraps these Base UI parts and keeps their props:`,
      component.baseUiParts.map((part) => `- [${part.name}](${part.href})`).join("\n"),
    )
  }
  parts.push("## Source", withSource ? fence(component.source, "tsx") : `The full source of \`${component.name}.tsx\` is in ${markdownUrl(component.path)}.`)
  return `${parts.join("\n\n")}\n`
}

const componentList = () => components.map((component) => `- [${component.title}](${markdownUrl(component.path)}): ${component.description}`).join("\n")

const guideList = () =>
  ["/installation", "/agents", "/theming", "/cli", "/create"]
    .map((path) => `- [${headOf(path).title.replace(/ · Plumbago$/, "")}](${markdownUrl(path)}): ${headOf(path).description}`)
    .join("\n")

const summary = `Plumbago is a set of calm React components that move like iOS: sheets you drag, rows you swipe, numbers that roll, popups that grow out of the button that opened them. Like shadcn/ui, a CLI copies each component's source into your project, and from then on it's your code. Components use Base UI for behavior and accessibility and Tailwind CSS v4 for style, themed by the Graphite design tokens.`

const facts = `- Requires React 19, Tailwind CSS v4 and TypeScript, such as a new Vite app.
- Set up a project with \`npx plumbago init\`, then add components with \`npx plumbago add <name>\`. They land in \`components/ui\`, and the \`cn\` helper in \`lib\`.
- Import them as \`@/components/ui/<name>\`. Named exports only; every component accepts \`className\`.
- Colors, type, corners and motion are CSS variables (\`--pb-*\`) mapped to Tailwind utilities such as \`bg-surface\`, \`text-ink\`, \`rounded-lg\` and \`ease-spring\`.
- Agents can also use the Claude Code skill (\`npx plumbago skill\`) or the MCP server (\`npx -y plumbago@latest mcp\`), described in ${markdownUrl("/agents")}.
- The latest CLI version is ${cliPackage.version}. The source is at https://github.com/ochotzas/plumbago.`

function homeMarkdown() {
  return `# Plumbago

> ${headOf("/").description}

${summary}

## Quick start

${fence("npx plumbago init\nnpx plumbago add button sheet swipe-row", "sh")}

${facts}

## Guides

${guideList()}

## Components

${componentList()}
`
}

function createMarkdown() {
  const head = headOf("/create")
  return `# Create a theme

> ${head.description}

The Create page at ${siteUrl}/create is interactive: pick an accent, grays, corners, density, menu style and fonts, and see them on a phone screen. It gives you a short preset code.

- Start a new project with the preset: \`npx plumbago init --preset <code>\`
- Restyle a project that already has Plumbago: \`npx plumbago apply <code>\`

\`apply\` only changes the preset's values in your theme file, so your own edits stay. See the [CLI guide](${markdownUrl("/cli")}) for every option.
`
}

export async function markdownPages(): Promise<MarkdownPage[]> {
  const guidePages: [string, () => string][] = [
    ["/", homeMarkdown],
    ["/installation", () => guideMarkdown("/installation", InstallationPage)],
    ["/agents", () => guideMarkdown("/agents", AgentsPage)],
    ["/theming", () => guideMarkdown("/theming", ThemingPage)],
    ["/cli", () => guideMarkdown("/cli", CliPage)],
    ["/create", createMarkdown],
    ["/changelog", () => guideMarkdown("/changelog", ChangelogPage)],
    ["/privacy", () => guideMarkdown("/privacy", PrivacyPage)],
  ]
  const loaded = await Promise.all(components.map((component) => loadComponent(component)))
  return [
    ...guidePages.map(([path, render]) => ({ path, render, renderOverview: render })),
    ...loaded.map((component) => ({
      path: component.path,
      render: () => componentMarkdown(component, true),
      renderOverview: () => componentMarkdown(component, false),
    })),
  ].map(({ path, render, renderOverview }) => {
    const head = headOf(path)
    return { path, file: markdownFile(path), title: head.title, description: head.description, markdown: render(), overview: renderOverview() }
  })
}

export function llmsText() {
  return `# Plumbago

> ${headOf("/").description}

${summary}

${facts}

Every docs page is also available as Markdown: add \`.md\` to its URL (the home page is ${markdownUrl("/")}). The whole documentation in one file, without component source, is at ${siteUrl}/llms-full.txt.

## Guides

- [Introduction](${markdownUrl("/")}): ${guides[0]?.description ?? ""}
${guideList()}

## Components

${componentList()}

## Optional

- [Changelog](${markdownUrl("/changelog")}): ${headOf("/changelog").description}
- [Privacy Policy](${markdownUrl("/privacy")}): ${headOf("/privacy").description}
- [Source on GitHub](https://github.com/ochotzas/plumbago): the registry, the CLI and this site.
`
}

export function llmsFullText(pages: MarkdownPage[]) {
  return `${pages.map((page) => `URL: ${markdownUrl(page.path)}\n\n${page.overview.trim()}`).join("\n\n---\n\n")}\n`
}
