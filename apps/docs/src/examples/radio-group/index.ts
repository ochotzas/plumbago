import { CircleDot } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = CircleDot

export const aliases = ["radio", "option list", "choice"]

export const usage = `import { Radio, RadioGroup } from "@plumbago/ui/radio-group"

<RadioGroup defaultValue="table" aria-label="Service">
  <label className="flex items-center gap-3">
    <Radio value="table" />
    Table service
  </label>
  <label className="flex items-center gap-3">
    <Radio value="counter" />
    Order at the counter
  </label>
</RadioGroup>`

export const examples = ["demo", "option-list", "disabled"]

export const notes: ExampleNote[] = [
  {
    example: "demo",
    text: "arrow keys move the choice, tab leaves the group",
    pointsTo: '[data-slot="radio-group"] > :last-child [data-slot="radio"]',
    align: "start",
  },
  { example: "option-list", text: "the tap area is 44, the circle 24", pointsTo: '[data-slot="list-row"]:last-child [data-slot="radio"]', align: "end" },
]
