import { Button } from "@plumbago/ui/button"
import { Empty, EmptyActions, EmptyDescription, EmptyIcon, EmptyTitle } from "@plumbago/ui/empty"
import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { ReceiptText } from "lucide-react"
import { useState } from "react"

type Order = { id: number; table: string; dishes: string }

const startingOrders: Order[] = [
  { id: 1, table: "Table 4", dishes: "Burrata, slow-roasted lamb" },
  { id: 2, table: "Table 9", dishes: "Mushroom risotto, fig tart" },
]

const newOrders = ["Charred aubergine, spritz", "Lamb for two, red wine", "Fig tart, espresso"]

export default function EmptyDemo() {
  const [orders, setOrders] = useState(startingOrders)
  const [serving, setServing] = useState<number[]>([])
  const [nextId, setNextId] = useState(3)

  function serve(id: number) {
    setServing((list) => [...list, id])
    setTimeout(() => {
      setOrders((list) => list.filter((order) => order.id !== id))
      setServing((list) => list.filter((servingId) => servingId !== id))
    }, 220)
  }

  function addOrder() {
    setOrders((list) => [...list, { id: nextId, table: `Table ${(nextId % 12) + 1}`, dishes: newOrders[nextId % newOrders.length] ?? "" }])
    setNextId((id) => id + 1)
  }

  return (
    <Island variant="list" className="w-full max-w-md">
      {orders.length === 0 ? (
        <Empty>
          <EmptyIcon>
            <ReceiptText strokeWidth={1.75} />
          </EmptyIcon>
          <EmptyTitle>No open orders</EmptyTitle>
          <EmptyDescription>New orders from the floor show up here.</EmptyDescription>
          <EmptyActions>
            <Button onClick={addOrder}>New order</Button>
          </EmptyActions>
        </Empty>
      ) : (
        orders.map((order) => (
          <ListRow
            key={order.id}
            data-leaving={serving.includes(order.id) || undefined}
            className="transition-[opacity,translate,scale,filter,background-color] duration-spring ease-spring starting:translate-y-1.5 starting:scale-98 starting:opacity-0 motion-safe:starting:blur-[8px] data-leaving:-translate-y-1 data-leaving:scale-98 data-leaving:opacity-0 data-leaving:duration-base data-leaving:ease-in motion-safe:data-leaving:blur-[8px]"
          >
            <ListRowText>
              <ListRowTitle>{order.table}</ListRowTitle>
              <ListRowSubtitle>{order.dishes}</ListRowSubtitle>
            </ListRowText>
            <Button size="sm" variant="secondary" onClick={() => serve(order.id)}>
              Serve
            </Button>
          </ListRow>
        ))
      )}
    </Island>
  )
}
