import { IslandLabel, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { ReorderGrip, ReorderList, ReorderRow } from "@plumbago/ui/reorder-list"
import { useState } from "react"

const startingTasks = [
  { id: "stock", title: "Count the wine stock", due: "Before lunch" },
  { id: "fish", title: "Receive the fish order", due: "10:30" },
  { id: "stocks", title: "Start the lamb stock", due: "11:00" },
  { id: "dough", title: "Prove the bread dough", due: "12:00" },
  { id: "menu", title: "Print the dinner menu", due: "16:00" },
  { id: "floor", title: "Brief the floor team", due: "17:30" },
]

export default function ReorderListDemo() {
  const [tasks, setTasks] = useState(startingTasks)

  const moveTask = (from: number, to: number) => {
    setTasks((current) => {
      const next = [...current]
      const [moved] = next.splice(from, 1)
      if (moved) next.splice(to, 0, moved)
      return next
    })
  }

  return (
    <div className="w-full max-w-md">
      <IslandLabel>Prep today</IslandLabel>
      <ReorderList onReorder={moveTask}>
        {tasks.map((task) => (
          <ReorderRow key={task.id}>
            <ListRowText>
              <ListRowTitle>{task.title}</ListRowTitle>
              <ListRowSubtitle>{task.due}</ListRowSubtitle>
            </ListRowText>
            <ReorderGrip aria-label={`Reorder ${task.title}`} />
          </ReorderRow>
        ))}
      </ReorderList>
    </div>
  )
}
