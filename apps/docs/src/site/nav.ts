import { BookOpen, Bot, Download, History, type LucideIcon, Palette, SlidersHorizontal, SquareDashed, SquareTerminal } from "lucide-react"
import { components } from "./content.ts"

export type NavItem = { title: string; path: string; icon: LucideIcon; description: string; keywords?: string[] }
export type NavGroup = { title: string; items: NavItem[] }

export const guides: NavItem[] = [
  { title: "Introduction", path: "/", icon: BookOpen, description: "What Plumbago is and how it differs from a component package." },
  { title: "Installation", path: "/installation", icon: Download, description: "Set up a React and Tailwind project, then add your first component." },
  { title: "Theming", path: "/theming", icon: Palette, description: "The Graphite tokens behind every component, in light and dark." },
  { title: "CLI", path: "/cli", icon: SquareTerminal, description: "Every plumbago command and option." },
  {
    title: "AI agents",
    path: "/agents",
    icon: Bot,
    description: "Docs, a skill and an MCP server so Claude Code, Cursor and other agents add Plumbago components instead of writing look-alikes.",
    keywords: ["claude", "cursor", "agent", "mcp", "llms", "skill"],
  },
]

export const createItem: NavItem = {
  title: "Create a theme",
  path: "/create",
  icon: SlidersHorizontal,
  description: "Pick an accent, grays, corners, density, menus and fonts, see them on a real screen, and copy one command.",
  keywords: ["create", "preset", "theme", "customize"],
}

export const changelogItem: NavItem = {
  title: "Changelog",
  path: "/changelog",
  icon: History,
  description: "What changed in each release of Plumbago.",
  keywords: ["version", "release", "update"],
}

export const componentItems: NavItem[] = components.map((component) => ({
  title: component.title,
  path: component.path,
  icon: component.icon ?? SquareDashed,
  description: component.description,
  keywords: component.aliases,
}))

export const navGroups: NavGroup[] = [
  { title: "Getting started", items: guides },
  { title: "Components", items: componentItems },
]

export const searchGroups: NavGroup[] = [
  { title: "Getting started", items: [...guides, createItem, changelogItem] },
  { title: "Components", items: componentItems },
]

export const allItems = navGroups.flatMap((group) => group.items)

export function neighbours(path: string) {
  const index = allItems.findIndex((item) => item.path === path)
  return { previous: index > 0 ? allItems[index - 1] : undefined, next: index >= 0 ? allItems[index + 1] : undefined }
}
