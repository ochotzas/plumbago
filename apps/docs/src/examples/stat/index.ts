import { ChartNoAxesColumn } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = ChartNoAxesColumn

export const aliases = ["metric", "kpi", "statistic", "number", "counter"]

export const usage = `import { Stat, StatLabel, StatValue } from "@plumbago/ui/stat"

<Stat>
  <StatValue>3</StatValue>
  <StatLabel>of 7 done</StatLabel>
</Stat>`

export const examples = ["demo", "row", "plain"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "tap it. the digits roll to the new number", pointsTo: '[data-slot="button"]', align: "end" },
  { example: "plain", text: "tabular figures, so a number never wobbles", pointsTo: '[data-slot="stat-value"]', align: "start" },
]
