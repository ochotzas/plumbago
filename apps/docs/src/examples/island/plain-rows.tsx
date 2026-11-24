import { Island, IslandLabel, ListRow, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"

export default function IslandPlainRows() {
  return (
    <div className="w-full max-w-md">
      <IslandLabel>Restaurant</IslandLabel>
      <Island variant="list">
        <ListRow>
          <ListRowText>
            <ListRowTitle>Opening hours</ListRowTitle>
          </ListRowText>
          <ListRowValue>12:00 – 23:00</ListRowValue>
        </ListRow>
        <ListRow>
          <ListRowText>
            <ListRowTitle>Tables</ListRowTitle>
          </ListRowText>
          <ListRowValue>18</ListRowValue>
        </ListRow>
      </Island>
    </div>
  )
}
