import { Island, IslandLabel } from "@plumbago/ui/island"
import { Stat, StatLabel, StatValue } from "@plumbago/ui/stat"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@plumbago/ui/table"
import { useId } from "react"

const tables = [
  { name: "Window 2", covers: 4, spend: "€86.50" },
  { name: "Bar 5", covers: 2, spend: "€31.00" },
  { name: "Garden 1", covers: 6, spend: "€142.80" },
]

export default function TableBesideAStat() {
  const labelId = useId()

  return (
    <div className="grid w-full max-w-4xl grid-cols-1 gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <div className="flex flex-col">
        <IslandLabel>Tonight</IslandLabel>
        <Island className="flex flex-1 flex-col justify-between gap-6">
          <Stat>
            <StatValue>€260</StatValue>
            <StatLabel>revenue so far</StatLabel>
          </Stat>
          <p className="text-footnote text-ink-2">3 tables · 12 covers</p>
        </Island>
      </div>
      <div>
        <IslandLabel id={labelId}>Spend by table</IslandLabel>
        <Table aria-labelledby={labelId}>
          <TableHeader>
            <TableRow>
              <TableHead>Table</TableHead>
              <TableHead numeric>Covers</TableHead>
              <TableHead numeric>Spend</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tables.map((row) => (
              <TableRow key={row.name}>
                <TableCell>{row.name}</TableCell>
                <TableCell numeric>{row.covers}</TableCell>
                <TableCell numeric>{row.spend}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
