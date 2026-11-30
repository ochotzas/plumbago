import { SegmentedControlItem, SegmentedControlList, SegmentedControlPanel, SegmentedControlPanels, SegmentedControlRoot } from "@plumbago/ui/segmented-control"

const ranges = [
  { value: "day", label: "Day", booked: 86, seats: 120, note: "Friday, 16 October · 34 walk-ins" },
  { value: "week", label: "Week", booked: 540, seats: 840, note: "12 to 18 October · busiest on Saturday" },
  { value: "month", label: "Month", booked: 2310, seats: 3600, note: "October · the best night was Saturday the 24th, with 168 covers and a full terrace" },
]

export default function SegmentedControlWithPanels() {
  return (
    <SegmentedControlRoot defaultValue="day" className="w-full max-w-sm">
      <SegmentedControlList aria-label="Range" className="w-full">
        {ranges.map((range) => (
          <SegmentedControlItem key={range.value} value={range.value}>
            {range.label}
          </SegmentedControlItem>
        ))}
      </SegmentedControlList>
      <SegmentedControlPanels>
        {ranges.map((range) => (
          <SegmentedControlPanel key={range.value} value={range.value} className="flex flex-col gap-1 px-1">
            <p className="flex items-baseline gap-2">
              <span className="text-stat font-bold tabular-nums">{range.booked.toLocaleString("en-GB")}</span>
              <span className="text-footnote font-medium text-ink-2">of {range.seats.toLocaleString("en-GB")} seats booked</span>
            </p>
            <p className="text-footnote font-medium text-ink-2">{range.note}</p>
          </SegmentedControlPanel>
        ))}
      </SegmentedControlPanels>
    </SegmentedControlRoot>
  )
}
