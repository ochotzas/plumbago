import { Island, ListRow, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"

export default function CountBadgeInListRows() {
  return (
    <Island variant="list" className="w-full max-w-md">
      <ListRow>
        <ListRowText>
          <ListRowTitle>Today</ListRowTitle>
        </ListRowText>
        <ListRowValue>5</ListRowValue>
      </ListRow>
      <ListRow>
        <ListRowText>
          <ListRowTitle>Overdue</ListRowTitle>
        </ListRowText>
        <ListRowValue>2</ListRowValue>
      </ListRow>
      <ListRow>
        <ListRowText>
          <ListRowTitle>Someday</ListRowTitle>
        </ListRowText>
        <ListRowValue>18</ListRowValue>
      </ListRow>
    </Island>
  )
}
