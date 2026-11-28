import { ArrowDownUp } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = ArrowDownUp

export const aliases = ["reorder", "sort", "drag and drop", "sortable", "move"]

export const usage = `import { ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { ReorderGrip, ReorderList, ReorderRow } from "@plumbago/ui/reorder-list"
import type { ExampleNote } from "../../site/content.ts"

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

export const notes: ExampleNote[] = [
  { example: "demo", text: "hold a row a moment to lift it, then drag", pointsTo: '[data-slot="reorder-row"]:last-child', align: "start" },
  {
    example: "demo",
    text: "tab to a grip, space lifts, arrows move, esc undoes",
    pointsTo: '[data-slot="reorder-row"]:last-child [data-slot="reorder-grip"]',
    align: "end",
  },
]
