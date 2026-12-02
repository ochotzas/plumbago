import { IslandLabel } from "@plumbago/ui/island"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@plumbago/ui/table"
import { Tag, type TagVariant } from "@plumbago/ui/tag"
import { useId } from "react"

const bookings: { guest: string; time: string; covers: number; table: string; status: string; variant: TagVariant }[] = [
  { guest: "Marta Silva", time: "18:30", covers: 4, table: "Window 2", status: "Seated", variant: "success" },
  { guest: "Jonas Weber", time: "19:00", covers: 2, table: "Bar 5", status: "Arriving", variant: "warning" },
  { guest: "Aiko Tanaka", time: "19:15", covers: 6, table: "Garden 1", status: "Confirmed", variant: "neutral" },
  { guest: "Leo Martin", time: "20:00", covers: 3, table: "Booth 4", status: "Cancelled", variant: "danger" },
]

export default function TableDemo() {
  const labelId = useId()

  return (
    <div className="w-full max-w-2xl">
      <IslandLabel id={labelId}>Tonight's bookings</IslandLabel>
      <Table aria-labelledby={labelId}>
        <TableHeader>
          <TableRow>
            <TableHead>Guest</TableHead>
            <TableHead>Time</TableHead>
            <TableHead numeric>Covers</TableHead>
            <TableHead>Table</TableHead>
            <TableHead align="end">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bookings.map((booking) => (
            <TableRow key={booking.guest}>
              <TableCell>{booking.guest}</TableCell>
              <TableCell className="text-ink-2 tabular-nums">{booking.time}</TableCell>
              <TableCell numeric>{booking.covers}</TableCell>
              <TableCell className="text-ink-2">{booking.table}</TableCell>
              <TableCell align="end">
                <Tag variant={booking.variant}>{booking.status}</Tag>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
