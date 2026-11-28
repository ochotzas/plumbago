import { ChartNoAxesGantt } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = ChartNoAxesGantt

export const aliases = ["loading", "meter", "steps"]

export const usage = `import { Progress } from "@plumbago/ui/progress"

<Progress value={3} max={7} />`

export const examples = ["demo", "continuous", "indeterminate"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "up to ten steps get segments, more becomes a bar", pointsTo: '[data-slot="progress"]', align: "start" },
  { example: "indeterminate", text: "reduced motion stills the sweep into a dimmed bar", pointsTo: '[data-slot="progress"]', align: "end" },
]
