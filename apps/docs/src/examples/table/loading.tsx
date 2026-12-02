import { cn } from "@plumbago/lib/cn"
import { Button } from "@plumbago/ui/button"
import { IslandLabel } from "@plumbago/ui/island"
import { SkeletonText } from "@plumbago/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@plumbago/ui/table"
import { useCallback, useEffect, useId, useRef, useState } from "react"

const dishes = [
  { dish: "Mushroom risotto", sold: 128, revenue: "€1,920" },
  { dish: "Grilled sea bass", sold: 96, revenue: "€2,112" },
  { dish: "Burrata with figs", sold: 74, revenue: "€740" },
]

const layer = "col-start-1 row-start-1 transition-[opacity,filter,translate,scale]"
const shown = "delay-[120ms] duration-spring ease-spring"
const hidden = "pointer-events-none opacity-0 duration-[160ms] ease-in motion-safe:-translate-y-1 motion-safe:scale-98 motion-safe:blur-[8px]"

function SalesHeader() {
  return (
    <TableHeader>
      <TableRow>
        <TableHead>Dish</TableHead>
        <TableHead numeric>Sold</TableHead>
        <TableHead numeric>Revenue</TableHead>
      </TableRow>
    </TableHeader>
  )
}

export default function TableLoading() {
  const labelId = useId()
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
    <div className="w-full max-w-xl">
      <div className="mb-2 flex items-center justify-between">
        <IslandLabel id={labelId} className="mb-0">
          Sales today
        </IslandLabel>
        <Button variant="secondary" size="sm" onClick={load} disabled={!loaded}>
          Refresh
        </Button>
      </div>
      <div className="grid">
        <Table aria-labelledby={labelId} aria-busy="true" className={cn(layer, loaded ? hidden : shown)} inert={loaded}>
          <SalesHeader />
          <TableBody>
            {dishes.map((row) => (
              <TableRow key={row.dish}>
                <TableCell>
                  <SkeletonText className="w-36" />
                </TableCell>
                <TableCell numeric>
                  <SkeletonText className="ml-auto w-8" />
                </TableCell>
                <TableCell numeric>
                  <SkeletonText className="ml-auto w-14" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Table aria-labelledby={labelId} className={cn(layer, loaded ? shown : hidden)} inert={!loaded}>
          <SalesHeader />
          <TableBody>
            {dishes.map((row) => (
              <TableRow key={row.dish}>
                <TableCell>{row.dish}</TableCell>
                <TableCell numeric>{row.sold}</TableCell>
                <TableCell numeric>{row.revenue}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
