import { Text } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = Text

export const aliases = ["multiline", "text area"]

export const usage = `import { TextareaField } from "@plumbago/ui/textarea"

<TextareaField label="Description" placeholder="What makes this dish special" />`

export const examples = ["demo", "with-description", "error", "disabled", "inside-an-island"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "it grows as you type, up to 320, then scrolls", pointsTo: '[data-slot="textarea"]', align: "end" },
  { example: "with-description", text: "the hint sits under it, and gives way to an error", pointsTo: '[data-slot="field-description"]', align: "start" },
]
