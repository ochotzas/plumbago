import { Button } from "@plumbago/ui/button"
import { Empty, EmptyActions, EmptyDescription, EmptyIcon, EmptyTitle } from "@plumbago/ui/empty"
import { Island } from "@plumbago/ui/island"
import { CalendarDays } from "lucide-react"

export default function EmptyInAnIsland() {
  return (
    <Island className="w-full max-w-md">
      <Empty>
        <EmptyIcon>
          <CalendarDays strokeWidth={1.75} />
        </EmptyIcon>
        <EmptyTitle>No reservations tonight</EmptyTitle>
        <EmptyDescription>Bookings for tonight show up here.</EmptyDescription>
        <EmptyActions>
          <Button>Add booking</Button>
        </EmptyActions>
      </Empty>
    </Island>
  )
}
