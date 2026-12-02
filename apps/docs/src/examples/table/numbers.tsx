import { IslandLabel } from "@plumbago/ui/island"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@plumbago/ui/table"
import { useId } from "react"

const dishes = [
  { dish: "Mushroom risotto", sold: 128, revenue: 1920, change: 12.4 },
  { dish: "Grilled sea bass", sold: 96, revenue: 2112, change: 4.1 },
  { dish: "Burrata with figs", sold: 74, revenue: 740, change: -3.8 },
  { dish: "Dark chocolate tart", sold: 61, revenue: 549, change: 0.6 },
]

const euro = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 })

export default function TableNumbers() {
  const labelId = useId()

  return (
    <div className="w-full max-w-xl">
      <IslandLabel id={labelId}>Weekly sales by dish</IslandLabel>
      <Table aria-labelledby={labelId}>
        <TableHeader>
          <TableRow>
            <TableHead>Dish</TableHead>
            <TableHead numeric>Sold</TableHead>
            <TableHead numeric>Revenue</TableHead>
            <TableHead numeric>Change</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {dishes.map((row) => (
            <TableRow key={row.dish}>
              <TableCell>{row.dish}</TableCell>
              <TableCell numeric>{row.sold}</TableCell>
              <TableCell numeric>{euro.format(row.revenue)}</TableCell>
              <TableCell numeric className={row.change < 0 ? "text-danger" : "text-ink-2"}>
                {row.change > 0 ? "+" : ""}
                {row.change.toFixed(1)}%
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
