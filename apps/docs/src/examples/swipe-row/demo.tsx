import { Button } from "@plumbago/ui/button"
import { Island, IslandLabel, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@plumbago/ui/menu"
import { SwipeRow, useSwipeRow } from "@plumbago/ui/swipe-row"
import { Toaster, toast } from "@plumbago/ui/toast"
import { Ellipsis, Trash2 } from "lucide-react"
import { useState } from "react"

type Task = { id: string; title: string; due: string }

const startingTasks: Task[] = [
  { id: "stock", title: "Count the wine stock", due: "Today" },
  { id: "supplier", title: "Call the fish supplier", due: "Today" },
  { id: "menu", title: "Print the new dinner menu", due: "Tomorrow" },
  { id: "rota", title: "Send the weekend rota", due: "Friday" },
]

function TaskMenu({ task }: { task: Task }) {
  const row = useSwipeRow()

  return (
    <Menu>
      <MenuTrigger render={<Button variant="plain" size="icon-sm" aria-label={`More actions for ${task.title}`} />}>
        <Ellipsis strokeWidth={1.75} aria-hidden="true" />
      </MenuTrigger>
      <MenuContent align="end">
        <MenuItem icon={<Trash2 strokeWidth={1.75} aria-hidden="true" />} destructive onClick={row.remove}>
          Delete
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}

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
          <p className="px-4 py-[13px] text-ink-2 transition-[opacity,filter,translate] duration-spring ease-spring starting:opacity-0 motion-safe:starting:translate-y-1.5 motion-safe:starting:blur-[8px]">
            Nothing left to do
          </p>
        ) : (
          tasks.map((task) => (
            <SwipeRow key={task.id} appear={task.id === restoredId} onDelete={() => remove(task.id)}>
              <ListRowText>
                <ListRowTitle>{task.title}</ListRowTitle>
                <ListRowSubtitle>{task.due}</ListRowSubtitle>
              </ListRowText>
              <TaskMenu task={task} />
            </SwipeRow>
          ))
        )}
      </Island>
    </div>
  )
}
