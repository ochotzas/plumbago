import { Table2 } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = Table2

export const aliases = ["data", "grid", "rows", "columns", "spreadsheet"]

export const usage = `import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@plumbago/ui/table"

<Table>
  <TableCaption>Tonight's bookings</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Guest</TableHead>
      <TableHead numeric>Covers</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Marta Silva</TableCell>
      <TableCell numeric>4</TableCell>
    </TableRow>
  </TableBody>
</Table>`

export const examples = ["demo", "numbers", "clickable-rows", "wide", "beside-a-stat"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "thin rules between rows, no vertical lines", pointsTo: '[data-slot="table-body"] > :last-child', align: "end" },
  {
    example: "numbers",
    text: "right-aligned and tabular, so the digits stack",
    pointsTo: '[data-slot="table-body"] > :last-child > :nth-child(2)',
    align: "start",
  },
  { example: "clickable-rows", text: "tab to a row, press Enter. it counts as a click", pointsTo: '[data-slot="table-body"] > :last-child', align: "end" },
]
