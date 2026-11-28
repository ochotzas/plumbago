import { BellDot } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = BellDot

export const aliases = ["notification badge", "counter", "dot", "unread"]

export const usage = `import { Button } from "@plumbago/ui/button"
import { CountBadge, CountBadgeAnchor } from "@plumbago/ui/count-badge"
import type { ExampleNote } from "../../site/content.ts"

<CountBadgeAnchor>
  <Button size="icon" variant="secondary" aria-label="Notifications">
    <Bell />
  </Button>
  <CountBadge count={3} label="3 unread" />
</CountBadgeAnchor>`

export const examples = ["demo", "dot", "changing", "overflow", "toolbar", "in-list-rows"]

export const notes: ExampleNote[] = [
  { example: "changing", text: "the number rolls up when it grows, down when it shrinks", pointsTo: '[data-slot="count-badge"]', align: "start" },
  { example: "overflow", text: "past 99 it reads 99+, or set your own max", pointsTo: '[data-slot="count-badge-anchor"]:last-of-type', align: "end" },
]
