import { Tag } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = Tag

export const aliases = ["badge", "label", "status"]

export const usage = `import { Tag } from "@plumbago/ui/tag"

<Tag variant="success">Paid</Tag>`

export const examples = ["demo", "categories", "removable", "in-list-rows"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "a label, not a button. tapping does nothing", pointsTo: '[data-slot="tag"]:last-child', align: "end" },
  { example: "removable", text: "the × looks 16, but you can hit it from 44", pointsTo: '[data-slot="tag-remove"]', align: "start" },
]
