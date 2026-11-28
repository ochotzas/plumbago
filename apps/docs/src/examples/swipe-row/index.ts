import { MoveLeft } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = MoveLeft

export const aliases = ["swipe", "swipe to delete", "list row", "armed swipe"]

export const usage = `import { Island, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { SwipeRow } from "@plumbago/ui/swipe-row"

<Island variant="list">
  <SwipeRow onDelete={() => removeTask(task.id)}>
    <ListRowText>
      <ListRowTitle>{task.title}</ListRowTitle>
    </ListRowText>
  </SwipeRow>
</Island>`

export const examples = ["demo", "armed-swipe", "with-menu"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "swipe left. drag past 55% and it deletes itself", pointsTo: '[data-slot="swipe-row"]:last-child', align: "start" },
  { example: "armed-swipe", text: "past 38% the disc swells. let go and it fires", pointsTo: '[data-slot="swipe-row"]:last-child', align: "end" },
]
