import { Button } from "@plumbago/ui/button"
import { CountBadge, CountBadgeAnchor } from "@plumbago/ui/count-badge"
import { ReceiptText } from "lucide-react"

export default function CountBadgeOverflow() {
  return (
    <div className="flex items-center justify-center gap-6">
      <CountBadgeAnchor>
        <Button size="icon" variant="secondary" aria-label="Orders">
          <ReceiptText strokeWidth={1.75} aria-hidden="true" />
        </Button>
        <CountBadge count={99} label="99 orders waiting" />
      </CountBadgeAnchor>
      <CountBadgeAnchor>
        <Button size="icon" variant="secondary" aria-label="Orders">
          <ReceiptText strokeWidth={1.75} aria-hidden="true" />
        </Button>
        <CountBadge count={142} label="142 orders waiting" />
      </CountBadgeAnchor>
      <CountBadgeAnchor>
        <Button size="icon" variant="secondary" aria-label="Orders">
          <ReceiptText strokeWidth={1.75} aria-hidden="true" />
        </Button>
        <CountBadge count={142} max={9} label="142 orders waiting" />
      </CountBadgeAnchor>
    </div>
  )
}
