import { Button } from "@plumbago/ui/button"
import { CountBadge, CountBadgeAnchor } from "@plumbago/ui/count-badge"
import { ReceiptText } from "lucide-react"

export default function CountBadgeDemo() {
  return (
    <CountBadgeAnchor>
      <Button size="icon" variant="secondary" aria-label="Orders">
        <ReceiptText strokeWidth={1.75} aria-hidden="true" />
      </Button>
      <CountBadge count={3} label="3 new orders" />
    </CountBadgeAnchor>
  )
}
