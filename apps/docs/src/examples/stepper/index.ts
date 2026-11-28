import { Minus } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = Minus

export const aliases = ["number field", "quantity", "counter", "plus minus"]

export const usage = `import { Stepper } from "@plumbago/ui/stepper"

<Stepper label="Guests" defaultValue={2} min={1} max={12} />`

export const examples = ["demo", "inside-an-island", "at-a-bound", "disabled"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "click the number to type your own", pointsTo: '[data-slot="stepper-value"]', align: "start" },
  { example: "demo", text: "tap +. the number slides, the button sinks a touch", pointsTo: '[data-slot="stepper-increment"]', align: "end" },
  { example: "at-a-bound", text: "at the minimum, the minus goes grey and stops", pointsTo: '[data-slot="stepper-decrement"]', align: "start" },
]
