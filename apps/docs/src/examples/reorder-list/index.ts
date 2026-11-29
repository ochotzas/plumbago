import { GripVertical } from "lucide-react"

export const icon = GripVertical

export const aliases = ["reorder", "sort", "drag and drop", "sortable", "move"]

export const usage = `import { ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { ReorderGrip, ReorderList, ReorderRow } from "@plumbago/ui/reorder-list"

<ReorderList onReorder={(from, to) => moveTask(from, to)}>
  {tasks.map((task) => (
    <ReorderRow key={task.id}>
      <ListRowText>
        <ListRowTitle>{task.title}</ListRowTitle>
      </ListRowText>
      <ReorderGrip aria-label={\`Reorder \${task.title}\`} />
    </ReorderRow>
  ))}
</ReorderList>`

export const examples = ["demo", "with-menu", "course-order"]
