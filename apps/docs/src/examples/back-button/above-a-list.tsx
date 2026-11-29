import { BackButton } from "@plumbago/ui/back-button"
import { Island, ListRow, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"

const hours = [
  { days: "Monday", time: "Closed" },
  { days: "Tuesday to Friday", time: "12:00–23:00" },
  { days: "Saturday and Sunday", time: "11:00–23:30" },
]

export default function BackButtonAboveAList() {
  return (
    <div className="w-full max-w-md">
      <BackButton>Settings</BackButton>
      <h2 className="mt-2 mb-4 text-title1 font-bold text-ink">Opening hours</h2>
      <Island variant="list">
        {hours.map((row) => (
          <ListRow key={row.days}>
            <ListRowText>
              <ListRowTitle>{row.days}</ListRowTitle>
            </ListRowText>
            <ListRowValue className="tabular-nums">{row.time}</ListRowValue>
          </ListRow>
        ))}
      </Island>
    </div>
  )
}
