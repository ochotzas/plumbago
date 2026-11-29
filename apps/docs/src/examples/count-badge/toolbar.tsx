import { Button } from "@plumbago/ui/button"
import { CountBadge, CountBadgeAnchor } from "@plumbago/ui/count-badge"
import { Bell, CalendarDays, ReceiptText, Utensils } from "lucide-react"

export default function CountBadgeToolbar() {
  return (
    <div className="flex items-center justify-center gap-1">
      <CountBadgeAnchor>
        <Button size="icon" variant="plain" aria-label="Orders">
          <ReceiptText strokeWidth={1.75} aria-hidden="true" />
        </Button>
        <CountBadge count={12} label="12 open orders" />
      </CountBadgeAnchor>
      <Button size="icon" variant="plain" aria-label="Menu">
        <Utensils strokeWidth={1.75} aria-hidden="true" />
      </Button>
      <CountBadgeAnchor>
        <Button size="icon" variant="plain" aria-label="Reservations">
          <CalendarDays strokeWidth={1.75} aria-hidden="true" />
        </Button>
        <CountBadge dot label="New reservation" />
      </CountBadgeAnchor>
      <CountBadgeAnchor>
        <Button size="icon" variant="plain" aria-label="Notifications">
          <Bell strokeWidth={1.75} aria-hidden="true" />
        </Button>
        <CountBadge count={0} label="No new notifications" />
      </CountBadgeAnchor>
    </div>
  )
}
