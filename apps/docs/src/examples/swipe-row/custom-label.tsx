import { Button } from "@plumbago/ui/button"
import { Island, IslandLabel, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@plumbago/ui/menu"
import { SwipeRow, useSwipeRow } from "@plumbago/ui/swipe-row"
import { Toaster, toast } from "@plumbago/ui/toast"
import { Ellipsis, UserMinus } from "lucide-react"
import { useState } from "react"

type Supplier = { id: string; name: string; day: string }

const startingSuppliers: Supplier[] = [
  { id: "fish", name: "Harbour Fish Co.", day: "Tuesday" },
  { id: "veg", name: "Green Acre Farm", day: "Daily" },
  { id: "bread", name: "Corner Bakery", day: "Daily" },
]

function SupplierMenu({ supplier }: { supplier: Supplier }) {
  const row = useSwipeRow()

  return (
    <Menu>
      <MenuTrigger render={<Button variant="plain" size="icon-sm" aria-label={`More actions for ${supplier.name}`} />}>
        <Ellipsis strokeWidth={1.75} aria-hidden="true" />
      </MenuTrigger>
      <MenuContent align="end">
        <MenuItem icon={<UserMinus strokeWidth={1.75} aria-hidden="true" />} destructive onClick={row.remove}>
          Remove
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}

export default function SwipeRowCustomLabel() {
  const [suppliers, setSuppliers] = useState(startingSuppliers)
  const [restoredId, setRestoredId] = useState<string | null>(null)

  const remove = (supplier: Supplier) => {
    const index = suppliers.indexOf(supplier)
    setRestoredId(null)
    setSuppliers((current) => current.filter((item) => item.id !== supplier.id))
    toast({
      title: `${supplier.name} removed`,
      action: {
        label: "Undo",
        onClick: () => {
          setRestoredId(supplier.id)
          setSuppliers((current) => [...current.slice(0, index), supplier, ...current.slice(index)])
        },
      },
    })
  }

  return (
    <div className="w-full max-w-md">
      <Toaster />
      <IslandLabel>Suppliers</IslandLabel>
      <Island variant="list">
        {suppliers.map((supplier) => (
          <SwipeRow key={supplier.id} appear={supplier.id === restoredId} deleteLabel="Remove" onDelete={() => remove(supplier)}>
            <ListRowText>
              <ListRowTitle>{supplier.name}</ListRowTitle>
            </ListRowText>
            <ListRowValue>{supplier.day}</ListRowValue>
            <SupplierMenu supplier={supplier} />
          </SwipeRow>
        ))}
      </Island>
    </div>
  )
}
