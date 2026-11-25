import { SegmentedControlItem, SegmentedControlList, SegmentedControlPanel, SegmentedControlPanels, SegmentedControlRoot } from "@plumbago/ui/segmented-control"

const ranges = [
  { value: "day", label: "Day", done: 3, total: 7, note: "Friday, 16 October" },
  { value: "week", label: "Week", done: 18, total: 31, note: "12 to 18 October" },
  { value: "month", label: "Month", done: 64, total: 112, note: "October" },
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
              <span className="text-stat font-bold tabular-nums">{range.done}</span>
              <span className="text-footnote font-medium text-ink-2">of {range.total} tasks done</span>
            </p>
            <p className="text-footnote font-medium text-ink-2">{range.note}</p>
          </SegmentedControlPanel>
        ))}
      </SegmentedControlPanels>
    </SegmentedControlRoot>
  )
}
