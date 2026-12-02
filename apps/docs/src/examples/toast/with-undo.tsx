import { Button } from "@plumbago/ui/button"
import { Island, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { SwipeRow, useSwipeRow } from "@plumbago/ui/swipe-row"
import { Toaster, toast } from "@plumbago/ui/toast"
import { useState } from "react"

type Dish = { id: string; name: string; price: string }

const startingDishes: Dish[] = [
  { id: "tartare", name: "Beef tartare", price: "€16.00" },
  { id: "risotto", name: "Wild mushroom risotto", price: "€19.50" },
  { id: "tart", name: "Lemon tart", price: "€8.00" },
]

function RemoveButton({ name }: { name: string }) {
  const row = useSwipeRow()

  return (
    <Button variant="secondary" size="sm" aria-label={`Remove ${name}`} onClick={row.remove}>
      Remove
    </Button>
  )
}

export default function ToastWithUndo() {
  const [dishes, setDishes] = useState(startingDishes)
  const [restoredId, setRestoredId] = useState<string | null>(null)

  const remove = (dish: Dish) => {
    const index = dishes.indexOf(dish)
    setRestoredId(null)
    setDishes((current) => current.filter((item) => item.id !== dish.id))
    toast({
      title: "Dish removed",
      action: {
        label: "Undo",
        onClick: () => {
          setRestoredId(dish.id)
          setDishes((current) => [...current.slice(0, index), dish, ...current.slice(index)])
        },
      },
    })
  }

  return (
    <div className="w-full max-w-md">
      <Toaster />
      <Island variant="list">
        {dishes.length === 0 ? (
          <div className="flex items-center justify-between gap-3 px-4 py-2.5 transition-[opacity,filter,translate] duration-spring ease-spring starting:opacity-0 motion-safe:starting:translate-y-1.5 motion-safe:starting:blur-[8px]">
            <p className="text-ink-2">No dishes on this menu</p>
            <Button variant="secondary" size="sm" onClick={() => setDishes(startingDishes)}>
              Add them back
            </Button>
          </div>
        ) : (
          dishes.map((dish) => (
            <SwipeRow key={dish.id} appear={dish.id === restoredId} onDelete={() => remove(dish)}>
              <ListRowText>
                <ListRowTitle>{dish.name}</ListRowTitle>
                <ListRowSubtitle className="tabular-nums">{dish.price}</ListRowSubtitle>
              </ListRowText>
              <RemoveButton name={dish.name} />
            </SwipeRow>
          ))
        )}
      </Island>
    </div>
  )
}
