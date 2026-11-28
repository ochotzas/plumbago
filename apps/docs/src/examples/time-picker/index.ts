import { Clock } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = Clock

export const aliases = ["time", "clock", "wheel picker", "time input"]

export const usage = `import { TimePicker } from "@plumbago/ui/time-picker"

<TimePicker defaultValue="19:30" onValueChange={(time) => console.log(time)} />`

export const examples = ["demo", "with-a-footnote", "twelve-hour", "limited-hours", "inside-an-island", "with-a-field"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "open it, then scroll or press ↑ ↓. Enter closes", pointsTo: '[data-slot="time-picker"]', align: "start" },
  { example: "limited-hours", text: "times outside the range grey out, unpickable", pointsTo: '[data-slot="time-picker"]', align: "end" },
]
