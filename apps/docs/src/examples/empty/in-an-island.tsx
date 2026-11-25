import { Button } from "@plumbago/ui/button"
import { Empty, EmptyActions, EmptyDescription, EmptyIcon, EmptyTitle } from "@plumbago/ui/empty"
import { Island } from "@plumbago/ui/island"
import { ListChecks } from "lucide-react"

export default function EmptyInAnIsland() {
  return (
    <Island className="w-full max-w-md">
      <Empty>
        <EmptyIcon>
          <ListChecks strokeWidth={1.75} />
        </EmptyIcon>
        <EmptyTitle>No tasks yet</EmptyTitle>
        <EmptyDescription>Add your first task to get started.</EmptyDescription>
        <EmptyActions>
          <Button>Add task</Button>
        </EmptyActions>
      </Empty>
    </Island>
  )
}
