import { IslandLabel } from "@plumbago/ui/island"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@plumbago/ui/table"
import { Tag, type TagVariant } from "@plumbago/ui/tag"
import { useId } from "react"

const prep: { task: string; station: string; owner: string; due: string; minutes: number; status: string; variant: TagVariant }[] = [
  { task: "Make the veal jus", station: "Sauce", owner: "Marta Rossi", due: "Before 16:00", minutes: 90, status: "Late", variant: "danger" },
  { task: "Portion the sea bass", station: "Fish", owner: "Jonas Weber", due: "Before 17:00", minutes: 40, status: "Due soon", variant: "warning" },
  { task: "Roll the fresh pasta", station: "Pasta", owner: "Ana Lima", due: "Before 17:30", minutes: 60, status: "To do", variant: "neutral" },
  { task: "Bake the focaccia", station: "Pastry", owner: "Tom Okafor", due: "Before 18:00", minutes: 45, status: "Done", variant: "success" },
]

export default function TableWide() {
  const labelId = useId()

  return (
    <div className="w-full max-w-3xl">
      <IslandLabel id={labelId}>Prep before service</IslandLabel>
      <Table aria-labelledby={labelId} className="max-w-full">
        <TableHeader>
          <TableRow>
            <TableHead>Task</TableHead>
            <TableHead className="min-w-28">Station</TableHead>
            <TableHead className="min-w-32">Owner</TableHead>
            <TableHead>Due</TableHead>
            <TableHead numeric>Minutes</TableHead>
            <TableHead align="end">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {prep.map((row) => (
            <TableRow key={row.task}>
              <TableCell className="whitespace-nowrap">{row.task}</TableCell>
              <TableCell>{row.station}</TableCell>
              <TableCell className="whitespace-nowrap text-ink-2">{row.owner}</TableCell>
              <TableCell className="whitespace-nowrap text-ink-2 tabular-nums">{row.due}</TableCell>
              <TableCell numeric>{row.minutes}</TableCell>
              <TableCell align="end">
                <Tag variant={row.variant}>{row.status}</Tag>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
