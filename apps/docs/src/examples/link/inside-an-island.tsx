import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { Link } from "@plumbago/ui/link"

export default function LinkInsideAnIsland() {
  return (
    <Island variant="list" className="w-full max-w-md">
      <ListRow>
        <ListRowText>
          <ListRowTitle>Seasonal tasting menu</ListRowTitle>
          <ListRowSubtitle>
            Prices follow the <Link href="/suppliers">supplier list</Link>.
          </ListRowSubtitle>
        </ListRowText>
      </ListRow>
    </Island>
  )
}
