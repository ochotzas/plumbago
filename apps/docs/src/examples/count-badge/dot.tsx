import { Button } from "@plumbago/ui/button"
import { CountBadge, CountBadgeAnchor } from "@plumbago/ui/count-badge"
import { Bell } from "lucide-react"

export default function CountBadgeDot() {
  return (
    <CountBadgeAnchor>
      <Button size="icon" variant="secondary" aria-label="Notifications">
        <Bell strokeWidth={1.75} aria-hidden="true" />
      </Button>
      <CountBadge dot label="New activity" />
    </CountBadgeAnchor>
  )
}
