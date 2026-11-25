import { Button } from "@plumbago/ui/button"
import { CountBadge, CountBadgeAnchor } from "@plumbago/ui/count-badge"
import { Bell } from "lucide-react"
import { useState } from "react"

export default function CountBadgeChanging() {
  const [unread, setUnread] = useState(3)

  return (
    <div className="flex items-center justify-center gap-6">
      <CountBadgeAnchor>
        <Button size="icon" variant="secondary" aria-label="Notifications">
          <Bell strokeWidth={1.75} aria-hidden="true" />
        </Button>
        <CountBadge count={unread} label={`${unread} unread`} />
      </CountBadgeAnchor>
      <div className="flex gap-2">
        <Button variant="secondary" onClick={() => setUnread((count) => count + 1)}>
          Add
        </Button>
        <Button variant="secondary" onClick={() => setUnread((count) => Math.max(0, count - 1))}>
          Clear one
        </Button>
      </div>
    </div>
  )
}
