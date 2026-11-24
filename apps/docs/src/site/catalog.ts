import type { ComponentType } from "react"

type Meta = { title: string; description: string }
type DemoModule = { default: ComponentType; order?: number }

const metas = import.meta.glob<Meta>("../../../../registry/ui/*.json", { eager: true, import: "default" })
const demos = import.meta.glob<DemoModule>("../demos/*.tsx", { eager: true })

const nameOf = (path: string) =>
  path
    .split("/")
    .at(-1)
    ?.replace(/\.(json|tsx)$/, "") ?? path

export type Entry = Meta & { name: string; Demo: ComponentType | null; order: number }

export const catalog: Entry[] = Object.entries(metas)
  .map(([path, meta]) => {
    const name = nameOf(path)
    const demo = Object.entries(demos).find(([demoPath]) => nameOf(demoPath) === name)?.[1]
    return { name, ...meta, Demo: demo?.default ?? null, order: demo?.order ?? 100 }
  })
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))
