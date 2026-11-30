import { BlurSwap } from "@plumbago/lib/blur-swap"
import { Checkbox } from "@plumbago/ui/checkbox"
import { Island } from "@plumbago/ui/island"
import { Progress, ProgressLabel } from "@plumbago/ui/progress"
import { useState } from "react"

const startingTasks = [
  { id: "stock", title: "Strain the chicken stock", done: true },
  { id: "herbs", title: "Pick the herbs", done: true },
  { id: "shallots", title: "Slice the shallots", done: true },
  { id: "butter", title: "Whip the brown butter", done: false },
  { id: "bread", title: "Proof the focaccia", done: false },
  { id: "tuile", title: "Bake the parmesan tuiles", done: false },
  { id: "fridge", title: "Label the walk-in", done: false },
]

export default function ProgressDemo() {
  const [tasks, setTasks] = useState(startingTasks)
  const done = tasks.filter((task) => task.done).length
  const toggle = (id: string, checked: boolean) => setTasks((list) => list.map((task) => (task.id === id ? { ...task, done: checked } : task)))
  return (
    <Island className="flex w-full max-w-sm flex-col gap-4">
      <Progress value={done} max={tasks.length}>
        <ProgressLabel>
          <BlurSwap text={String(done)} className="text-stat font-bold text-ink tabular-nums" />
          of {tasks.length} prep tasks done
        </ProgressLabel>
      </Progress>
      <div className="flex flex-col">
        {tasks.map((task) => (
          <label key={task.id} className="flex h-11 cursor-pointer items-center gap-3 text-body text-ink">
            <Checkbox checked={task.done} onCheckedChange={(checked) => toggle(task.id, checked)} />
            {task.title}
          </label>
        ))}
      </div>
    </Island>
  )
}
