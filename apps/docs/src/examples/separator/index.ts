import { SeparatorHorizontal } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = SeparatorHorizontal

export const aliases = ["divider", "rule", "hr"]

export const usage = `import { Separator } from "@plumbago/ui/separator"

<Separator />`

export const examples = ["demo", "vertical"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "one pixel, in the line color. nothing heavier", pointsTo: '[data-slot="separator"]', align: "end" },
  { example: "vertical", text: "turned sideways, it stretches to the row's height", pointsTo: '[data-slot="separator"]', align: "end" },
]
