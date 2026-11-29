import { Island, ListRow, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"

const counts = [
  { title: "New orders", count: 5 },
  { title: "Waiting tables", count: 2 },
  { title: "Reservations tonight", count: 18 },
]

export default function CountBadgeInListRows() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Island variant="list">
        {counts.map((row) => (
          <ListRow key={row.title}>
            <ListRowText>
              <ListRowTitle>{row.title}</ListRowTitle>
            </ListRowText>
            <ListRowValue className="tabular-nums">{row.count}</ListRowValue>
          </ListRow>
        ))}
      </Island>
      <p className="px-4 text-footnote text-ink-2">In a row, a count is a plain number. Badges are for icons.</p>
    </div>
  )
}
