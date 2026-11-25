import { Button } from "@plumbago/ui/button"
import { Empty, EmptyActions, EmptyDescription, EmptyIcon, EmptyTitle } from "@plumbago/ui/empty"
import { ListChecks } from "lucide-react"

export default function EmptyDemo() {
  return (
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
  )
}
