import { Island, ListRow, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { Spinner } from "@plumbago/ui/spinner"

export default function SpinnerInListRows() {
  return (
    <Island variant="list" className="w-full max-w-md">
      <ListRow>
        <ListRowText>
          <ListRowTitle>Order flour and butter</ListRowTitle>
        </ListRowText>
        <Spinner label="Syncing" />
      </ListRow>
      <ListRow>
        <ListRowText>
          <ListRowTitle>Call the fish supplier</ListRowTitle>
        </ListRowText>
      </ListRow>
    </Island>
  )
}
