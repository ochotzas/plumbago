import { Button } from "@plumbago/ui/button"
import { CountBadge, CountBadgeAnchor } from "@plumbago/ui/count-badge"
import { Bell, CalendarDays, ListChecks, MessageSquare } from "lucide-react"

export default function CountBadgeToolbar() {
  return (
    <div className="flex items-center justify-center gap-1">
      <CountBadgeAnchor>
        <Button size="icon" variant="plain" aria-label="Tasks">
          <ListChecks strokeWidth={1.75} aria-hidden="true" />
        </Button>
        <CountBadge count={12} label="12 tasks due" />
      </CountBadgeAnchor>
      <Button size="icon" variant="plain" aria-label="Calendar">
        <CalendarDays strokeWidth={1.75} aria-hidden="true" />
      </Button>
      <CountBadgeAnchor>
        <Button size="icon" variant="plain" aria-label="Comments">
          <MessageSquare strokeWidth={1.75} aria-hidden="true" />
        </Button>
        <CountBadge dot label="New comments" />
      </CountBadgeAnchor>
      <CountBadgeAnchor>
        <Button size="icon" variant="plain" aria-label="Notifications">
          <Bell strokeWidth={1.75} aria-hidden="true" />
        </Button>
        <CountBadge count={0} label="No unread notifications" />
      </CountBadgeAnchor>
    </div>
  )
}
