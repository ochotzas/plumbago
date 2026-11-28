import { ChevronsUpDown } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = ChevronsUpDown

export const aliases = ["dropdown", "picker"]

export const usage = `import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger } from "@plumbago/ui/select"

<Select items={{ daily: "Every day", weekly: "Every week" }} defaultValue="daily">
  <SelectLabel>Repeat</SelectLabel>
  <SelectTrigger />
  <SelectContent>
    <SelectItem value="daily">Every day</SelectItem>
    <SelectItem value="weekly">Every week</SelectItem>
  </SelectContent>
</Select>`

export const examples = ["demo", "groups", "pop-up-button", "disabled"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "while it's open, the field wears an accent ring", pointsTo: '[data-slot="select-trigger"]', align: "start" },
  { example: "pop-up-button", text: "as a pill, the list opens at its right edge", pointsTo: '[data-slot="select-trigger"]', align: "end" },
]
