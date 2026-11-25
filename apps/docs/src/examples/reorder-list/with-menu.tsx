import { Button } from "@plumbago/ui/button"
import { IslandLabel, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@plumbago/ui/menu"
import { ReorderList, ReorderRow, useReorderRow } from "@plumbago/ui/reorder-list"
import { ArrowDown, ArrowUp, Ellipsis } from "lucide-react"
import { useState } from "react"

const startingSuppliers = ["Harbour Fish Co.", "Green Acre Farm", "Corner Bakery", "Olive Grove Imports", "Hill Dairy"]

function MoveMenu({ name }: { name: string }) {
  const { index, count, moveBy } = useReorderRow()

  return (
    <Menu>
      <MenuTrigger render={<Button variant="plain" size="icon-sm" aria-label={`More actions for ${name}`} />}>
        <Ellipsis strokeWidth={1.75} aria-hidden="true" />
      </MenuTrigger>
      <MenuContent align="end">
        <MenuItem icon={<ArrowUp strokeWidth={1.75} aria-hidden="true" />} disabled={index === 0} onClick={() => moveBy(-1)}>
          Move up
        </MenuItem>
        <MenuItem icon={<ArrowDown strokeWidth={1.75} aria-hidden="true" />} disabled={index === count - 1} onClick={() => moveBy(1)}>
          Move down
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}

export default function ReorderListWithMenu() {
  const [suppliers, setSuppliers] = useState(startingSuppliers)

  const moveSupplier = (from: number, to: number) => {
    setSuppliers((current) => {
      const next = [...current]
      const [moved] = next.splice(from, 1)
      if (moved) next.splice(to, 0, moved)
      return next
    })
  }

  return (
    <div className="w-full max-w-md">
      <IslandLabel>Order of calls</IslandLabel>
      <ReorderList onReorder={moveSupplier}>
        {suppliers.map((name) => (
          <ReorderRow key={name}>
            <ListRowText>
              <ListRowTitle>{name}</ListRowTitle>
            </ListRowText>
            <MoveMenu name={name} />
          </ReorderRow>
        ))}
      </ReorderList>
    </div>
  )
}
