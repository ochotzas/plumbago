import { Table2 } from "lucide-react"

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

export const examples = ["demo", "numbers", "clickable-rows", "loading", "empty", "wide", "beside-a-stat"]
