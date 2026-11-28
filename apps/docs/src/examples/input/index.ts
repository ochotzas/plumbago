import { TextCursorInput } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = TextCursorInput

export const aliases = ["text field", "search"]

export const usage = `import { TextField } from "@plumbago/ui/input"

<TextField label="Dish name" placeholder="Slow-roasted lamb shoulder" />`

export const examples = ["demo", "with-description", "error", "disabled", "search", "inside-an-island"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "52 tall, with an accent ring on focus", pointsTo: '[data-slot="input"]', align: "start" },
  { example: "error", text: "save it empty: the field shakes and says why", pointsTo: '[data-slot="button"]', align: "end" },
  { example: "search", text: "search is the compact one, 44 tall", pointsTo: '[data-slot="search-input"]', align: "start" },
]
