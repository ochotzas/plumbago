import { Inbox } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = Inbox

export const aliases = ["empty state", "no results", "blank slate", "error state"]

export const usage = `import { Button } from "@plumbago/ui/button"
import { Empty, EmptyActions, EmptyDescription, EmptyIcon, EmptyTitle } from "@plumbago/ui/empty"
import type { ExampleNote } from "../../site/content.ts"

<Empty>
  <EmptyIcon>
    <ListChecks strokeWidth={1.75} />
  </EmptyIcon>
  <EmptyTitle>No tasks yet</EmptyTitle>
  <EmptyDescription>Add your first task to get started.</EmptyDescription>
  <EmptyActions>
    <Button>Add task</Button>
  </EmptyActions>
</Empty>`

export const examples = ["demo", "in-an-island", "error", "no-results"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "one line of text and one button, never more", pointsTo: '[data-slot="empty-actions"]', align: "start" },
  { example: "error", text: "what happened, what to do, then the way to try again", pointsTo: '[data-slot="empty-actions"]', align: "end" },
]
