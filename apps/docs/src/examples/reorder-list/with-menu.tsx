import { Button } from "@plumbago/ui/button"
import { IslandLabel, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@plumbago/ui/menu"
import { ReorderList, ReorderRow, useReorderRow } from "@plumbago/ui/reorder-list"
import { Toaster, toast } from "@plumbago/ui/toast"
import { ArrowDown, ArrowUp, Ellipsis, Trash2 } from "lucide-react"
import { useRef, useState } from "react"

const startingSuppliers = ["Harbour Fish Co.", "Green Acre Farm", "Corner Bakery", "Olive Grove Imports", "Hill Dairy"]

function SupplierMenu({ name, onDelete }: { name: string; onDelete: () => void }) {
  const { index, count, moveBy } = useReorderRow()
  const deleteOnClose = useRef(false)

  return (
    <Menu
      onOpenChangeComplete={(open) => {
        if (open || !deleteOnClose.current) return
        deleteOnClose.current = false
        onDelete()
      }}
    >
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
        <MenuSeparator />
        <MenuItem
          destructive
          icon={<Trash2 strokeWidth={1.75} aria-hidden="true" />}
          onClick={() => {
            deleteOnClose.current = true
          }}
        >
          Delete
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

  const deleteSupplier = (name: string) => {
    const index = suppliers.indexOf(name)
    setSuppliers((current) => current.filter((supplier) => supplier !== name))
    toast({
      title: `${name} deleted`,
      action: {
        label: "Undo",
        onClick: () => setSuppliers((current) => [...current.slice(0, index), name, ...current.slice(index)]),
      },
    })
  }

  return (
    <div className="w-full max-w-md">
      <Toaster />
      <IslandLabel>Order of calls</IslandLabel>
      <ReorderList onReorder={moveSupplier}>
        {suppliers.map((name) => (
          <ReorderRow key={name}>
            <ListRowText>
              <ListRowTitle>{name}</ListRowTitle>
            </ListRowText>
            <SupplierMenu name={name} onDelete={() => deleteSupplier(name)} />
          </ReorderRow>
        ))}
      </ReorderList>
      {suppliers.length === 0 ? (
        <div className="mt-3 flex items-center justify-between gap-3 px-1 animate-pop-in">
          <p className="text-ink-2">No suppliers left to call</p>
          <Button variant="secondary" size="sm" onClick={() => setSuppliers(startingSuppliers)}>
            Add them back
          </Button>
        </div>
      ) : null}
    </div>
  )
}
