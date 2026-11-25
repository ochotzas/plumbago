import { IslandLabel } from "@plumbago/ui/island"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@plumbago/ui/table"
import { Tag, type TagVariant } from "@plumbago/ui/tag"

const tasks: { task: string; project: string; owner: string; due: string; estimate: number; status: string; variant: TagVariant }[] = [
  { task: "Send Q4 budget to Marko", project: "Work", owner: "Ana", due: "Mon 12 Oct", estimate: 3, status: "Overdue", variant: "danger" },
  { task: "Book flights to Lisbon", project: "Travel", owner: "Olger", due: "Wed 14 Oct", estimate: 1, status: "Due soon", variant: "warning" },
  { task: "Fix the bike light", project: "Home", owner: "Sam", due: "Thu 15 Oct", estimate: 2, status: "Open", variant: "neutral" },
  { task: "Call Mum about Sunday", project: "Family", owner: "Olger", due: "Sat 17 Oct", estimate: 1, status: "Done", variant: "success" },
]

export default function TableWide() {
  return (
    <div className="w-full max-w-3xl">
      <IslandLabel>Due this week</IslandLabel>
      <Table className="max-w-full">
        <TableCaption>Due this week</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Task</TableHead>
            <TableHead className="min-w-32">Project</TableHead>
            <TableHead className="min-w-32">Owner</TableHead>
            <TableHead>Due</TableHead>
            <TableHead numeric>Hours</TableHead>
            <TableHead align="end">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((row) => (
            <TableRow key={row.task}>
              <TableCell className="whitespace-nowrap">{row.task}</TableCell>
              <TableCell>{row.project}</TableCell>
              <TableCell className="text-ink-2">{row.owner}</TableCell>
              <TableCell className="whitespace-nowrap text-ink-2 tabular-nums">{row.due}</TableCell>
              <TableCell numeric>{row.estimate}</TableCell>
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
