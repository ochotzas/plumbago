import { BellDot } from "lucide-react"

export const icon = BellDot

export const aliases = ["notification badge", "counter", "dot", "unread"]

export const usage = `import { Button } from "@plumbago/ui/button"
import { CountBadge, CountBadgeAnchor } from "@plumbago/ui/count-badge"

<CountBadgeAnchor>
  <Button size="icon" variant="secondary" aria-label="Orders">
    <ReceiptText />
  </Button>
  <CountBadge count={3} label="3 new orders" />
</CountBadgeAnchor>`

export const examples = ["demo", "dot", "changing", "overflow", "toolbar", "in-list-rows"]
