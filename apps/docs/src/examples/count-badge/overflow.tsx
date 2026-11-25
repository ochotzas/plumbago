import { Button } from "@plumbago/ui/button"
import { CountBadge, CountBadgeAnchor } from "@plumbago/ui/count-badge"
import { Inbox } from "lucide-react"

export default function CountBadgeOverflow() {
  return (
    <div className="flex items-center justify-center gap-6">
      <CountBadgeAnchor>
        <Button size="icon" variant="secondary" aria-label="Inbox">
          <Inbox strokeWidth={1.75} aria-hidden="true" />
        </Button>
        <CountBadge count={99} label="99 tasks waiting" />
      </CountBadgeAnchor>
      <CountBadgeAnchor>
        <Button size="icon" variant="secondary" aria-label="Inbox">
          <Inbox strokeWidth={1.75} aria-hidden="true" />
        </Button>
        <CountBadge count={142} label="142 tasks waiting" />
      </CountBadgeAnchor>
      <CountBadgeAnchor>
        <Button size="icon" variant="secondary" aria-label="Inbox">
          <Inbox strokeWidth={1.75} aria-hidden="true" />
        </Button>
        <CountBadge count={142} max={9} label="142 tasks waiting" />
      </CountBadgeAnchor>
    </div>
  )
}
