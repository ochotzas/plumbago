import { Button } from "@plumbago/ui/button"
import { Toaster, toast } from "@plumbago/ui/toast"
import { useState } from "react"
import { Stage, Stages } from "../site/stage.tsx"

export const order = 110

const startingDishes = [
  { id: "tartare", name: "Beef tartare", price: "€16.00" },
  { id: "risotto", name: "Wild mushroom risotto", price: "€19.50" },
  { id: "tart", name: "Lemon tart", price: "€8.00" },
]

export default function ToastDemo() {
  const [dishes, setDishes] = useState(startingDishes)

  const remove = (id: string) => {
    const index = dishes.findIndex((dish) => dish.id === id)
    const removed = dishes[index]
    if (!removed) return
    setDishes((current) => current.filter((dish) => dish.id !== id))
    toast({
      title: "Dish removed",
      action: {
        label: "Undo",
        onClick: () => setDishes((current) => [...current.slice(0, index), removed, ...current.slice(index)]),
      },
    })
  }

  return (
    <Stages>
      <Toaster />
      <Stage label="Undo a removal" tone="surface">
        {dishes.length === 0 ? (
          <div className="flex items-center justify-between gap-3">
            <p className="text-body text-ink-2">No dishes on this menu</p>
            <Button variant="secondary" size="sm" onClick={() => setDishes(startingDishes)}>
              Add them back
            </Button>
          </div>
        ) : (
          <ul className="flex flex-col">
            {dishes.map((dish) => (
              <li key={dish.id} className="flex items-center justify-between gap-3 border-b border-line py-2 last:border-b-0">
                <div className="flex min-w-0 flex-col">
                  <span className="truncate text-body font-medium">{dish.name}</span>
                  <span className="text-footnote text-ink-2 tabular-nums">{dish.price}</span>
                </div>
                <Button variant="secondary" size="sm" onClick={() => remove(dish.id)}>
                  Remove
                </Button>
              </li>
            ))}
          </ul>
        )}
      </Stage>
      <Stage label="Results">
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={() => toast("Saved")}>Save menu</Button>
          <Button variant="secondary" onClick={() => toast.error("Couldn't publish. Check your connection.")}>
            Publish menu
          </Button>
        </div>
        <p className="text-footnote text-ink-2">
          Toasts rise from the bottom and leave on their own after 2.5 seconds, or 4.2 with Undo or an error. Swipe one down or sideways to dismiss it, and
          press F6 to reach it by keyboard.
        </p>
      </Stage>
    </Stages>
  )
}
