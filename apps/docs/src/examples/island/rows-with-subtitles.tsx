import { Island, IslandLabel, ListRow, ListRowChevron, ListRowSubtitle, ListRowText, ListRowThumb, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { CookingPot, Flame, Leaf } from "lucide-react"

export default function IslandRowsWithSubtitles() {
  return (
    <div className="w-full max-w-md">
      <IslandLabel>Today's specials</IslandLabel>
      <Island variant="list">
        <ListRow render={<button type="button" />}>
          <ListRowThumb>
            <CookingPot strokeWidth={1.75} aria-hidden="true" />
          </ListRowThumb>
          <ListRowText>
            <ListRowTitle>Burrata and charred peach</ListRowTitle>
            <ListRowSubtitle>Basil oil, toasted hazelnuts</ListRowSubtitle>
          </ListRowText>
          <ListRowValue>
            €14
            <ListRowChevron />
          </ListRowValue>
        </ListRow>
        <ListRow render={<button type="button" />}>
          <ListRowThumb>
            <Flame strokeWidth={1.75} aria-hidden="true" />
          </ListRowThumb>
          <ListRowText>
            <ListRowTitle>Grilled sea bream</ListRowTitle>
            <ListRowSubtitle>Fennel, lemon, new potatoes</ListRowSubtitle>
          </ListRowText>
          <ListRowValue>
            €26
            <ListRowChevron />
          </ListRowValue>
        </ListRow>
        <ListRow done render={<button type="button" />}>
          <ListRowThumb>
            <Leaf strokeWidth={1.75} aria-hidden="true" />
          </ListRowThumb>
          <ListRowText>
            <ListRowTitle>Wild mushroom risotto</ListRowTitle>
            <ListRowSubtitle>Sold out for tonight</ListRowSubtitle>
          </ListRowText>
          <ListRowValue>€19</ListRowValue>
        </ListRow>
      </Island>
    </div>
  )
}
