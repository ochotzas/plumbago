import { Columns3 } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = Columns3

export const aliases = ["tabs", "toggle group"]

export const usage = `import { SegmentedControl, SegmentedControlItem } from "@plumbago/ui/segmented-control"

<SegmentedControl aria-label="Order type" defaultValue="dine-in">
  <SegmentedControlItem value="dine-in">Dine in</SegmentedControlItem>
  <SegmentedControlItem value="takeaway">Takeaway</SegmentedControlItem>
</SegmentedControl>`

export const examples = ["demo", "with-panels", "inside-an-island"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "focus it and press →. arrows pick as they move", pointsTo: '[data-slot="segmented-control-item"]:last-child', align: "end" },
  { example: "with-panels", text: "the content blurs in as the pill lands", pointsTo: '[data-slot="segmented-control-panel"]', align: "end" },
  { example: "inside-an-island", text: "the label goes bold and the width doesn't move", pointsTo: '[data-slot="segmented-control-item"]', align: "start" },
]
