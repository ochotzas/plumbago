import { BlurSwap } from "@plumbago/lib/blur-swap"
import { Button } from "@plumbago/ui/button"
import { Island, IslandLabel, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@plumbago/ui/menu"
import { SwipeRow } from "@plumbago/ui/swipe-row"
import { Ban, Check, Ellipsis } from "lucide-react"
import { type ReactNode, useRef, useState } from "react"

const startingDishes = [
  { id: "tartare", name: "Beef tartare", price: "€16.00", soldOut: false },
  { id: "risotto", name: "Wild mushroom risotto", price: "€19.50", soldOut: false },
  { id: "sea-bass", name: "Grilled sea bass", price: "€24.00", soldOut: true },
  { id: "tart", name: "Lemon tart", price: "€8.00", soldOut: false },
]

type DishMenuProps = { name: string; soldOut: boolean; icon: ReactNode; onToggle: () => void }

function DishMenu({ name, soldOut, icon, onToggle }: DishMenuProps) {
  const toggleAfterClose = useRef(false)

  return (
    <Menu
      onOpenChangeComplete={(open) => {
        if (open || !toggleAfterClose.current) return
        toggleAfterClose.current = false
        onToggle()
      }}
    >
      <MenuTrigger render={<Button variant="plain" size="icon-sm" aria-label={`More actions for ${name}`} />}>
        <Ellipsis strokeWidth={1.75} aria-hidden="true" />
      </MenuTrigger>
      <MenuContent align="end">
        <MenuItem icon={icon} onClick={() => (toggleAfterClose.current = true)}>
          {soldOut ? "Back on the menu" : "Mark sold out"}
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}

export default function SwipeRowArmedSwipe() {
  const [dishes, setDishes] = useState(startingDishes)

  const toggle = (id: string) => {
    setDishes((current) => current.map((dish) => (dish.id === id ? { ...dish, soldOut: !dish.soldOut } : dish)))
  }

  return (
    <div className="w-full max-w-md">
      <IslandLabel>Tonight's menu</IslandLabel>
      <Island variant="list">
        {dishes.map((dish) => {
          const actionLabel = dish.soldOut ? "Back on" : "Sold out"
          const actionIcon = dish.soldOut ? <Check strokeWidth={1.75} aria-hidden="true" /> : <Ban strokeWidth={1.75} aria-hidden="true" />
          return (
            <SwipeRow
              key={dish.id}
              done={dish.soldOut}
              action={{ label: actionLabel, icon: actionIcon, tone: dish.soldOut ? "success" : "warning", onAction: () => toggle(dish.id) }}
            >
              <ListRowText>
                <ListRowTitle>{dish.name}</ListRowTitle>
              </ListRowText>
              <ListRowValue>
                <BlurSwap text={dish.soldOut ? "Sold out" : dish.price} align="end" />
              </ListRowValue>
              <DishMenu name={dish.name} soldOut={dish.soldOut} icon={actionIcon} onToggle={() => toggle(dish.id)} />
            </SwipeRow>
          )
        })}
      </Island>
    </div>
  )
}
