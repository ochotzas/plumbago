import { Button } from "@plumbago/ui/button"
import { Island, IslandLabel, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@plumbago/ui/menu"
import { SwipeRow } from "@plumbago/ui/swipe-row"
import { Ellipsis, Trash2 } from "lucide-react"
import { useState } from "react"

const startingSuppliers = [
  { id: "fish", name: "Harbour Fish Co.", day: "Tuesday" },
  { id: "veg", name: "Green Acre Farm", day: "Daily" },
  { id: "bread", name: "Corner Bakery", day: "Daily" },
]

export default function SwipeRowWithMenu() {
  const [suppliers, setSuppliers] = useState(startingSuppliers)

  const remove = (id: string) => {
    setSuppliers((current) => current.filter((supplier) => supplier.id !== id))
  }

  return (
    <div className="w-full max-w-md">
      <IslandLabel>Suppliers</IslandLabel>
      <Island variant="list">
        {suppliers.map((supplier) => (
          <SwipeRow key={supplier.id} onDelete={() => remove(supplier.id)}>
            <ListRowText>
              <ListRowTitle>{supplier.name}</ListRowTitle>
            </ListRowText>
            <ListRowValue>{supplier.day}</ListRowValue>
            <Menu>
              <MenuTrigger render={<Button variant="plain" size="icon-sm" aria-label={`More actions for ${supplier.name}`} />}>
                <Ellipsis strokeWidth={1.75} aria-hidden="true" />
              </MenuTrigger>
              <MenuContent align="end">
                <MenuItem icon={<Trash2 strokeWidth={1.75} aria-hidden="true" />} destructive onClick={() => remove(supplier.id)}>
                  Delete
                </MenuItem>
              </MenuContent>
            </Menu>
          </SwipeRow>
        ))}
      </Island>
    </div>
  )
}
