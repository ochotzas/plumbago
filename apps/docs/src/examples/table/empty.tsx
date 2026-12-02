import { Button } from "@plumbago/ui/button"
import { Empty, EmptyActions, EmptyDescription, EmptyIcon, EmptyTitle } from "@plumbago/ui/empty"
import { IslandLabel } from "@plumbago/ui/island"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@plumbago/ui/table"
import { CalendarDays } from "lucide-react"
import { useId } from "react"

export default function TableEmpty() {
  const labelId = useId()

  return (
    <div className="w-full max-w-xl">
      <IslandLabel id={labelId}>Tonight's bookings</IslandLabel>
      <Table aria-labelledby={labelId}>
        <TableHeader>
          <TableRow>
            <TableHead>Guest</TableHead>
            <TableHead>Time</TableHead>
            <TableHead numeric>Covers</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell colSpan={3} className="font-normal">
              <Empty>
                <EmptyIcon>
                  <CalendarDays strokeWidth={1.75} />
                </EmptyIcon>
                <EmptyTitle>No bookings tonight</EmptyTitle>
                <EmptyDescription>New bookings show up here as they come in.</EmptyDescription>
                <EmptyActions>
                  <Button>Add booking</Button>
                </EmptyActions>
              </Empty>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  )
}
