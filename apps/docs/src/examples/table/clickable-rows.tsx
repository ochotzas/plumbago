import { BlurSwap } from "@plumbago/lib/blur-swap"
import { IslandLabel, ListRowChevron } from "@plumbago/ui/island"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@plumbago/ui/table"
import { useId, useState } from "react"

const orders = [
  { id: "A-2041", table: "Window 2", items: 5, total: "€86.50" },
  { id: "A-2042", table: "Bar 5", items: 2, total: "€31.00" },
  { id: "A-2043", table: "Garden 1", items: 9, total: "€142.80" },
]

export default function TableClickableRows() {
  const labelId = useId()
  const [opened, setOpened] = useState<(typeof orders)[number] | null>(null)

  return (
    <div className="w-full max-w-xl">
      <IslandLabel id={labelId}>Open orders</IslandLabel>
      <Table aria-labelledby={labelId}>
        <TableHeader>
          <TableRow>
            <TableHead>Order</TableHead>
            <TableHead>Table</TableHead>
            <TableHead numeric>Items</TableHead>
            <TableHead numeric>Total</TableHead>
            <TableHead className="w-0 pl-0">
              <span className="sr-only">Open</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id} onClick={() => setOpened(order)}>
              <TableCell>{order.id}</TableCell>
              <TableCell className="text-ink-2">{order.table}</TableCell>
              <TableCell numeric>{order.items}</TableCell>
              <TableCell numeric>{order.total}</TableCell>
              <TableCell className="w-0 pl-0">
                <ListRowChevron />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <p className="mt-3 ml-1 text-footnote text-ink-2">
        <BlurSwap text={opened ? `Opened ${opened.id} for ${opened.table}` : "Pick an order to open it"} live />
      </p>
    </div>
  )
}
