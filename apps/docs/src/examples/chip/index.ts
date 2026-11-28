import { ListFilter } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = ListFilter

export const aliases = ["filter", "toggle"]

export const usage = `import { Chip, ChipGroup } from "@plumbago/ui/chip"

<ChipGroup defaultValue={["Mains"]} aria-label="Course">
  <Chip value="Starters">Starters</Chip>
  <Chip value="Mains">Mains</Chip>
</ChipGroup>`

export const examples = ["demo", "toggles", "with-icon", "inside-an-island"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "32 tall, 44 under the finger", pointsTo: '[data-slot="chip"]', align: "start" },
  { example: "with-icon", text: "selected, the icon turns light with the fill", pointsTo: '[data-slot="chip"]', align: "end" },
]
