import type { GuidePath } from "./page-paths.ts"

export const siteUrl = "https://plumbago.ochotzas.com"
const siteName = "Plumbago"

export const markdownUrl = (path: string) => `${siteUrl}${path === "/" ? "/index" : path}.md`
const repositoryUrl = "https://github.com/ochotzas/plumbago"

type PageText = { title: string; description: string }
export type ComponentText = PageText & { name: string }

const guideText: Record<GuidePath, PageText & { name: string }> = {
  "/": {
    name: "Introduction",
    title: "Plumbago: React components that move like iOS",
    description:
      "Calm React and Tailwind components that move like iOS: sheets you drag, rows you swipe, numbers that roll. Copy them in with one command and own the code.",
  },
  "/installation": {
    name: "Installation",
    title: "Installation · Plumbago",
    description: "Set up Plumbago in a React and Tailwind CSS v4 project with npx plumbago init, then add your first component with one command.",
  },
  "/theming": {
    name: "Theming",
    title: "Theming · Plumbago",
    description:
      "The Graphite tokens behind every Plumbago component: colors, type, corners, spacing and motion, in light and dark, as CSS variables and Tailwind utilities.",
  },
  "/create": {
    name: "Create a theme",
    title: "Create a theme · Plumbago",
    description: "Pick an accent, grays, corners, density, menus and fonts, see them on a real phone screen, and copy one command to theme your React app.",
  },
  "/cli": {
    name: "CLI",
    title: "CLI · Plumbago",
    description: "Every plumbago command and option: init, add, apply and list. The components ship inside the CLI, so it works offline.",
  },
  "/agents": {
    name: "AI agents",
    title: "AI agents · Plumbago",
    description:
      "Give Claude Code, Cursor and other agents Plumbago's docs as Markdown, a Claude Code skill and an MCP server, so they add components instead of writing look-alikes.",
  },
  "/changelog": {
    name: "Changelog",
    title: "Changelog · Plumbago",
    description: "What changed in each release of the plumbago CLI and the components it brings.",
  },
  "/privacy": {
    name: "Privacy Policy",
    title: "Privacy Policy · Plumbago",
    description: "This site collects nothing about you: no cookies, no analytics, no tracking. How GitHub Pages hosting works and what your rights are.",
  },
}

export type PageHead = { title: string; description: string; url: string; indexable: boolean; structuredData: object[] }

const breadcrumbs = (trail: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((step, index) => ({ "@type": "ListItem", position: index + 1, name: step.name, item: step.url })),
})

const homeStructuredData = [
  { "@context": "https://schema.org", "@type": "WebSite", name: siteName, url: `${siteUrl}/` },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: siteName,
    description: guideText["/"].description,
    url: `${siteUrl}/`,
    codeRepository: repositoryUrl,
    programmingLanguage: ["TypeScript", "React"],
    runtimePlatform: "Node.js",
    license: "https://www.apache.org/licenses/LICENSE-2.0",
    author: { "@type": "Person", name: "Olger Chotza" },
  },
]

export function pageHead(path: string, componentNamed: (name: string) => ComponentText | undefined): PageHead {
  const guide = guideText[path as GuidePath]
  if (guide) {
    const url = path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`
    const structuredData =
      path === "/"
        ? homeStructuredData
        : [
            breadcrumbs([
              { name: siteName, url: `${siteUrl}/` },
              { name: guide.name, url },
            ]),
          ]
    return { title: guide.title, description: guide.description, url, indexable: true, structuredData }
  }
  const component = path.startsWith("/components/") ? componentNamed(path.slice("/components/".length)) : undefined
  if (component) {
    const url = `${siteUrl}/components/${component.name}`
    return {
      title: `${component.title} · React component · Plumbago`,
      description: component.description,
      url,
      indexable: true,
      structuredData: [
        breadcrumbs([
          { name: siteName, url: `${siteUrl}/` },
          { name: component.title, url },
        ]),
      ],
    }
  }
  return {
    title: "Page not found · Plumbago",
    description: "This page doesn't exist. Search the docs or start from the introduction.",
    url: `${siteUrl}${path}`,
    indexable: false,
    structuredData: [],
  }
}

const escapeAttribute = (value: string) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
const escapeScript = (value: string) => value.replaceAll("<", "\\u003c")

type HeadTag = { tag: "title" | "meta" | "link" | "script"; attributes: Record<string, string>; text?: string }

export function headTags(head: PageHead): HeadTag[] {
  const tags: HeadTag[] = [
    { tag: "title", attributes: {}, text: head.title },
    { tag: "meta", attributes: { name: "description", content: head.description } },
    { tag: "meta", attributes: { property: "og:title", content: head.title } },
    { tag: "meta", attributes: { property: "og:description", content: head.description } },
    { tag: "meta", attributes: { name: "twitter:title", content: head.title } },
    { tag: "meta", attributes: { name: "twitter:description", content: head.description } },
  ]
  if (head.indexable) {
    tags.push(
      { tag: "link", attributes: { rel: "canonical", href: head.url } },
      { tag: "link", attributes: { rel: "alternate", type: "text/markdown", href: markdownUrl(new URL(head.url).pathname) } },
      { tag: "meta", attributes: { property: "og:url", content: head.url } },
    )
  } else {
    tags.push({ tag: "meta", attributes: { name: "robots", content: "noindex" } })
  }
  for (const data of head.structuredData) tags.push({ tag: "script", attributes: { type: "application/ld+json" }, text: JSON.stringify(data) })
  return tags
}

export function headHtml(head: PageHead) {
  return headTags(head)
    .map(({ tag, attributes, text }) => {
      const attributeText = Object.entries({ ...attributes, "data-head": "" })
        .map(([name, value]) => (value === "" ? ` ${name}` : ` ${name}="${escapeAttribute(value)}"`))
        .join("")
      if (tag === "meta" || tag === "link") return `<${tag}${attributeText} />`
      const body = tag === "script" ? escapeScript(text ?? "") : escapeAttribute(text ?? "")
      return `<${tag}${attributeText}>${body}</${tag}>`
    })
    .join("\n    ")
}

export function applyHead(head: PageHead) {
  for (const element of document.head.querySelectorAll("[data-head]")) element.remove()
  for (const { tag, attributes, text } of headTags(head)) {
    const element = document.createElement(tag)
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value)
    element.setAttribute("data-head", "")
    if (text !== undefined) element.textContent = text
    document.head.append(element)
  }
}

export const stripHead = (html: string) => html.replace(/\s*<(title|meta|link|script)\b[^>]*\bdata-head\b[^>]*?(\/>|>[\s\S]*?<\/\1>)/g, "")
