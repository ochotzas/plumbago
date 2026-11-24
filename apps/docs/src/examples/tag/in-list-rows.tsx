import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { Tag } from "@plumbago/ui/tag"
import { Check, Clock } from "lucide-react"

export default function TagInListRows() {
  return (
    <Island variant="list" className="w-full max-w-md">
      <ListRow>
        <ListRowText>
          <ListRowTitle>Tasting menu, seven courses</ListRowTitle>
          <ListRowSubtitle>Friday and Saturday</ListRowSubtitle>
        </ListRowText>
        <Tag variant="success" icon={<Check strokeWidth={2} aria-hidden="true" />}>
          Live
        </Tag>
      </ListRow>
      <ListRow>
        <ListRowText>
          <ListRowTitle>Autumn dessert menu</ListRowTitle>
          <ListRowSubtitle>Starts next week</ListRowSubtitle>
        </ListRowText>
        <Tag variant="warning" icon={<Clock strokeWidth={2} aria-hidden="true" />}>
          Soon
        </Tag>
      </ListRow>
    </Island>
  )
}
