import { Inbox } from "lucide-react"

export const icon = Inbox

export const aliases = ["empty state", "no results", "blank slate", "error state"]

export const usage = `import { Button } from "@plumbago/ui/button"
import { Empty, EmptyActions, EmptyDescription, EmptyIcon, EmptyTitle } from "@plumbago/ui/empty"

<Empty>
  <EmptyIcon>
    <CalendarDays strokeWidth={1.75} />
  </EmptyIcon>
  <EmptyTitle>No reservations tonight</EmptyTitle>
  <EmptyDescription>Bookings for tonight show up here.</EmptyDescription>
  <EmptyActions>
    <Button>Add booking</Button>
  </EmptyActions>
</Empty>`

export const examples = ["demo", "in-an-island", "error", "no-results"]
