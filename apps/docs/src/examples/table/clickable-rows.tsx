import { IslandLabel } from "@plumbago/ui/island"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@plumbago/ui/table"
import { Tag } from "@plumbago/ui/tag"
import { useState } from "react"

const orders = [
  { id: "A-2041", table: "Window 2", items: 5, total: "€86.50" },
  { id: "A-2042", table: "Bar 5", items: 2, total: "€31.00" },
  { id: "A-2043", table: "Garden 1", items: 9, total: "€142.80" },
]

export default function TableClickableRows() {
  const [opened, setOpened] = useState<string | null>(null)

  return (
    <div className="w-full max-w-xl">
      <IslandLabel>Open orders</IslandLabel>
      <Table>
        <TableCaption>Open orders</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Order</TableHead>
            <TableHead>Table</TableHead>
            <TableHead numeric>Items</TableHead>
            <TableHead numeric>Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id} onClick={() => setOpened(order.id)}>
              <TableCell>{order.id}</TableCell>
              <TableCell className="text-ink-2">{order.table}</TableCell>
              <TableCell numeric>{order.items}</TableCell>
              <TableCell numeric>{order.total}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <p className="mt-3 ml-1 flex items-center gap-2 text-footnote text-ink-2">Opened order {opened ? <Tag>{opened}</Tag> : "none yet"}</p>
    </div>
  )
}
