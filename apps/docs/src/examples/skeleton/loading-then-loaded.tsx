import { cn } from "@plumbago/lib/cn"
import { Avatar } from "@plumbago/ui/avatar"
import { Button } from "@plumbago/ui/button"
import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { Skeleton, SkeletonText } from "@plumbago/ui/skeleton"
import { useCallback, useEffect, useRef, useState } from "react"

const orders = [
  { table: "Table 4", items: "Burrata, sea bream", total: "€38.50", guest: "Ana Lima", photo: "/people/ana-lima.webp" },
  { table: "Table 9", items: "Tasting menu for two", total: "€124.00", guest: "Tom Okafor", photo: "/people/tom-okafor.webp" },
  { table: "Table 12", items: "Lamb shoulder, wine", total: "€61.00", guest: "Marta Rossi", photo: "/people/marta-rossi.webp" },
]

const layer = "col-start-1 row-start-1 transition-[opacity,filter,translate,scale]"
const shown = "delay-[120ms] duration-spring ease-spring"
const hidden = "pointer-events-none opacity-0 duration-[160ms] ease-in motion-safe:-translate-y-1 motion-safe:scale-98 motion-safe:blur-[8px]"

export default function SkeletonLoadingThenLoaded() {
  const [loaded, setLoaded] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  const load = useCallback(() => {
    setLoaded(false)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setLoaded(true), 1600)
  }, [])

  useEffect(() => {
    load()
    return () => clearTimeout(timer.current)
  }, [load])

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-title2 font-bold text-ink">Tonight's orders</h3>
        <Button variant="secondary" size="sm" onClick={load} disabled={!loaded}>
          Refresh
        </Button>
      </div>
      <div className="grid">
        <Island variant="list" className={cn(layer, loaded ? hidden : shown)} role="status" aria-label="Loading tonight's orders" inert={loaded}>
          {orders.map((order) => (
            <ListRow key={order.table}>
              <Skeleton className="size-[34px] shrink-0 rounded-full" />
              <ListRowText>
                <SkeletonText className="w-1/3 text-body/[22px]" />
                <SkeletonText className="w-1/2 text-footnote" />
              </ListRowText>
              <SkeletonText className="w-14 text-body" />
            </ListRow>
          ))}
        </Island>
        <Island variant="list" className={cn(layer, loaded ? shown : hidden)} inert={!loaded}>
          {orders.map((order) => (
            <ListRow key={order.table}>
              <Avatar name={order.guest} src={order.photo} />
              <ListRowText>
                <ListRowTitle>{order.table}</ListRowTitle>
                <ListRowSubtitle>{order.items}</ListRowSubtitle>
              </ListRowText>
              <ListRowValue className="tabular-nums">{order.total}</ListRowValue>
            </ListRow>
          ))}
        </Island>
      </div>
    </div>
  )
}
