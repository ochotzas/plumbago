import { Island, IslandFooter, IslandLabel, ListRow, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"

const details = [
  { title: "Opening hours", value: "12:00–23:00" },
  { title: "Last orders", value: "22:30" },
  { title: "Tables", value: "18" },
]

export default function IslandPlainRows() {
  return (
    <div className="w-full max-w-md">
      <IslandLabel>Restaurant</IslandLabel>
      <Island variant="list">
        {details.map((row) => (
          <ListRow key={row.title}>
            <ListRowText>
              <ListRowTitle>{row.title}</ListRowTitle>
            </ListRowText>
            <ListRowValue>{row.value}</ListRowValue>
          </ListRow>
        ))}
      </Island>
      <IslandFooter>Guests see these hours on your booking page.</IslandFooter>
    </div>
  )
}
