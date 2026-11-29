import { Button } from "@plumbago/ui/button"
import { CountBadge, CountBadgeAnchor } from "@plumbago/ui/count-badge"
import { ReceiptText } from "lucide-react"
import { useState } from "react"

export default function CountBadgeChanging() {
  const [orders, setOrders] = useState(2)

  return (
    <div className="flex items-center justify-center gap-6">
      <CountBadgeAnchor>
        <Button size="icon" variant="secondary" aria-label="Orders">
          <ReceiptText strokeWidth={1.75} aria-hidden="true" />
        </Button>
        <CountBadge count={orders} label={orders === 1 ? "1 new order" : `${orders} new orders`} />
      </CountBadgeAnchor>
      <div className="flex gap-2">
        <Button variant="secondary" onClick={() => setOrders((count) => count + 1)}>
          New order
        </Button>
        <Button variant="secondary" disabled={orders === 0} onClick={() => setOrders((count) => Math.max(0, count - 1))}>
          Serve one
        </Button>
      </div>
    </div>
  )
}
