import { BackButton } from "@plumbago/ui/back-button"
import { Island, ListRow, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"

export default function BackButtonAboveAList() {
  return (
    <div className="w-full max-w-md">
      <BackButton>Settings</BackButton>
      <h2 className="mt-2 mb-4 text-title1 font-bold text-ink">Notifications</h2>
      <Island variant="list">
        <ListRow>
          <ListRowText>
            <ListRowTitle>Daily summary</ListRowTitle>
          </ListRowText>
          <ListRowValue>8:00</ListRowValue>
        </ListRow>
        <ListRow>
          <ListRowText>
            <ListRowTitle>Due reminders</ListRowTitle>
          </ListRowText>
          <ListRowValue>On</ListRowValue>
        </ListRow>
      </Island>
    </div>
  )
}
