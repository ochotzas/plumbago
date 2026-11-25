import { Island, IslandLabel, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { SwipeRow } from "@plumbago/ui/swipe-row"
import { Toaster, toast } from "@plumbago/ui/toast"
import { useState } from "react"

const startingTasks = [
  { id: "stock", title: "Count the wine stock", due: "Today" },
  { id: "supplier", title: "Call the fish supplier", due: "Today" },
  { id: "menu", title: "Print the new dinner menu", due: "Tomorrow" },
  { id: "rota", title: "Send the weekend rota", due: "Friday" },
]

export default function SwipeRowDemo() {
  const [tasks, setTasks] = useState(startingTasks)
  const [restoredId, setRestoredId] = useState<string | null>(null)

  const remove = (id: string) => {
    const index = tasks.findIndex((task) => task.id === id)
    const removed = tasks[index]
    if (!removed) return
    setRestoredId(null)
    setTasks((current) => current.filter((task) => task.id !== id))
    toast({
      title: "Task deleted",
      action: {
        label: "Undo",
        onClick: () => {
          setRestoredId(id)
          setTasks((current) => [...current.slice(0, index), removed, ...current.slice(index)])
        },
      },
    })
  }

  return (
    <div className="w-full max-w-md">
      <Toaster />
      <IslandLabel>Tasks</IslandLabel>
      <Island variant="list">
        {tasks.length === 0 ? (
          <p className="px-4 py-[13px] text-ink-2">Nothing left to do</p>
        ) : (
          tasks.map((task) => (
            <SwipeRow key={task.id} appear={task.id === restoredId} onDelete={() => remove(task.id)}>
              <ListRowText>
                <ListRowTitle>{task.title}</ListRowTitle>
                <ListRowSubtitle>{task.due}</ListRowSubtitle>
              </ListRowText>
            </SwipeRow>
          ))
        )}
      </Island>
    </div>
  )
}
