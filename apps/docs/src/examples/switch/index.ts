import { ToggleRight } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = ToggleRight

export const aliases = ["toggle"]

export const usage = `import { Switch } from "@plumbago/ui/switch"

<Switch aria-label="Accept online orders" defaultChecked />`

export const examples = ["demo", "disabled", "in-list-rows", "inside-an-island"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "tap it. the thumb springs across, the track fills ink", pointsTo: '[data-slot="switch"]', align: "start" },
  { example: "demo", text: "it looks 31 tall, but you can hit it at 45", pointsTo: '[data-slot="switch"]', align: "end" },
]
