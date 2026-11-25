import { Island, IslandLabel, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { SwipeRow } from "@plumbago/ui/swipe-row"
import { Ban, Check } from "lucide-react"
import { useState } from "react"

const startingDishes = [
  { id: "tartare", name: "Beef tartare", price: "€16.00", soldOut: false },
  { id: "risotto", name: "Wild mushroom risotto", price: "€19.50", soldOut: false },
  { id: "sea-bass", name: "Grilled sea bass", price: "€24.00", soldOut: true },
  { id: "tart", name: "Lemon tart", price: "€8.00", soldOut: false },
]

export default function SwipeRowArmedSwipe() {
  const [dishes, setDishes] = useState(startingDishes)

  const toggle = (id: string) => {
    setDishes((current) => current.map((dish) => (dish.id === id ? { ...dish, soldOut: !dish.soldOut } : dish)))
  }

  return (
    <div className="w-full max-w-md">
      <IslandLabel>Tonight's menu</IslandLabel>
      <Island variant="list">
        {dishes.map((dish) => (
          <SwipeRow
            key={dish.id}
            done={dish.soldOut}
            action={{
              label: dish.soldOut ? "Back on" : "Sold out",
              icon: dish.soldOut ? <Check strokeWidth={1.75} aria-hidden="true" /> : <Ban strokeWidth={1.75} aria-hidden="true" />,
              tone: dish.soldOut ? "success" : "warning",
              onAction: () => toggle(dish.id),
            }}
          >
            <ListRowText>
              <ListRowTitle>{dish.name}</ListRowTitle>
            </ListRowText>
            <ListRowValue>{dish.soldOut ? "Sold out" : dish.price}</ListRowValue>
          </SwipeRow>
        ))}
      </Island>
    </div>
  )
}
