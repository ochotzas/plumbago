import { Button } from "@plumbago/ui/button"
import { CountBadge, CountBadgeAnchor } from "@plumbago/ui/count-badge"
import { CalendarDays } from "lucide-react"
import { useState } from "react"

export default function CountBadgeDot() {
  const [unseen, setUnseen] = useState(true)

  return (
    <div className="flex items-center justify-center gap-6">
      <CountBadgeAnchor>
        <Button size="icon" variant="secondary" aria-label="Reservations">
          <CalendarDays strokeWidth={1.75} aria-hidden="true" />
        </Button>
        <CountBadge dot open={unseen} label="New reservation" />
      </CountBadgeAnchor>
      <Button variant="secondary" onClick={() => setUnseen((value) => !value)}>
        {unseen ? "Mark as seen" : "New booking"}
      </Button>
    </div>
  )
}
