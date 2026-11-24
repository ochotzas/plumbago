import { Checkbox } from "@plumbago/ui/checkbox"
import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { useState } from "react"

const startingTasks = [
  { id: "oil", title: "Restock olive oil", due: "Today", done: true },
  { id: "fish", title: "Call the fish supplier", due: "Thursday", done: false },
  { id: "fryer", title: "Deep clean the fryer", due: "Saturday", done: false },
]

export default function CheckboxTaskList() {
  const [tasks, setTasks] = useState(startingTasks)
  const toggle = (id: string, done: boolean) => setTasks((list) => list.map((task) => (task.id === id ? { ...task, done } : task)))
  return (
    <Island variant="list" className="w-full max-w-md">
      {tasks.map((task) => (
        <ListRow key={task.id} done={task.done} render={<label />}>
          <Checkbox checked={task.done} onCheckedChange={(done) => toggle(task.id, done)} />
          <ListRowText>
            <ListRowTitle>{task.title}</ListRowTitle>
            <ListRowSubtitle>{task.due}</ListRowSubtitle>
          </ListRowText>
        </ListRow>
      ))}
    </Island>
  )
}
