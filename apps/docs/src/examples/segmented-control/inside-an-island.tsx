import { Island } from "@plumbago/ui/island"
import { SegmentedControl, SegmentedControlItem } from "@plumbago/ui/segmented-control"

const sections = ["All", "Food", "Drinks", "Wine"]

export default function SegmentedControlInsideAnIsland() {
  return (
    <Island className="w-full max-w-md">
      <SegmentedControl aria-label="Menu section" defaultValue="All" className="w-full">
        {sections.map((name) => (
          <SegmentedControlItem key={name} value={name}>
            {name}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </Island>
  )
}
