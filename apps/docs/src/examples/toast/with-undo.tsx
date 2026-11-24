import { Button } from "@plumbago/ui/button"
import { Island } from "@plumbago/ui/island"
import { toast } from "@plumbago/ui/toast"
import { useState } from "react"

const startingDishes = [
  { id: "tartare", name: "Beef tartare", price: "€16.00" },
  { id: "risotto", name: "Wild mushroom risotto", price: "€19.50" },
  { id: "tart", name: "Lemon tart", price: "€8.00" },
]

export default function ToastWithUndo() {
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
    <Island className="w-full max-w-md">
      {dishes.length === 0 ? (
        <div className="flex items-center justify-between gap-3">
          <p className="text-ink-2">No dishes on this menu</p>
          <Button variant="secondary" size="sm" onClick={() => setDishes(startingDishes)}>
            Add them back
          </Button>
        </div>
      ) : (
        <ul className="flex flex-col">
          {dishes.map((dish) => (
            <li key={dish.id} className="flex items-center justify-between gap-3 border-b border-line py-2 first:pt-0 last:border-b-0 last:pb-0">
              <div className="flex min-w-0 flex-col">
                <span className="truncate font-medium">{dish.name}</span>
                <span className="text-footnote text-ink-2 tabular-nums">{dish.price}</span>
              </div>
              <Button variant="secondary" size="sm" onClick={() => remove(dish.id)}>
                Remove
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Island>
  )
}
