import { MoveLeft } from "lucide-react"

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

export const examples = ["demo", "armed-swipe", "custom-label"]
