import { Island, IslandFooter, ListRow, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { Link } from "@plumbago/ui/link"

export default function LinkInAFootnote() {
  return (
    <div className="w-full max-w-md">
      <Island variant="list">
        <ListRow>
          <ListRowText>
            <ListRowTitle>Hold tables for</ListRowTitle>
          </ListRowText>
          <ListRowValue>15 min</ListRowValue>
        </ListRow>
        <ListRow>
          <ListRowText>
            <ListRowTitle>Cancellation fee</ListRowTitle>
          </ListRowText>
          <ListRowValue>€10 a guest</ListRowValue>
        </ListRow>
      </Island>
      <IslandFooter>
        Guests agree to these when they book. <Link href="/policy">Read the booking policy</Link>.
      </IslandFooter>
    </div>
  )
}
