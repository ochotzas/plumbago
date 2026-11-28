import { CircleCheck } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = CircleCheck

export const aliases = ["check", "tick", "checkbox group"]

export const usage = `import { Checkbox } from "@plumbago/ui/checkbox"

<label className="flex items-center gap-3">
  <Checkbox defaultChecked />
  Print a kitchen ticket
</label>`

export const examples = ["demo", "group-with-parent", "task-list", "disabled"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "the tap area reaches 10px past the circle", pointsTo: '[data-slot="checkbox"]', align: "start" },
  { example: "group-with-parent", text: "tick only some, and the parent turns into a dash", pointsTo: '[data-slot="checkbox"]', align: "start" },
]
