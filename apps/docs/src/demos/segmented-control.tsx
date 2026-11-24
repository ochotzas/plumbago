import { SegmentedControl, SegmentedControlItem, SegmentedControlList, SegmentedControlPanel, SegmentedControlRoot } from "@plumbago/ui/segmented-control"
import { useState } from "react"
import { Stage, Stages } from "../site/stage.tsx"

export const order = 70

const ranges = [
  { value: "day", label: "Day", done: 3, total: 7, note: "Friday, 16 October" },
  { value: "week", label: "Week", done: 18, total: 31, note: "12 to 18 October" },
  { value: "month", label: "Month", done: 64, total: 112, note: "October" },
]

const sections = ["All", "Food", "Drinks", "Wine"]

export default function SegmentedControlDemo() {
  const [service, setService] = useState("dine-in")
  const [section, setSection] = useState("All")

  return (
    <Stages>
      <Stage label="On the page">
        <SegmentedControlRoot defaultValue="day">
          <SegmentedControlList aria-label="Range" className="w-full sm:max-w-sm">
            {ranges.map((range) => (
              <SegmentedControlItem key={range.value} value={range.value}>
                {range.label}
              </SegmentedControlItem>
            ))}
          </SegmentedControlList>
          {ranges.map((range) => (
            <SegmentedControlPanel key={range.value} value={range.value} className="flex flex-col gap-1 px-1">
              <p className="m-0 flex items-baseline gap-2">
                <span className="text-stat font-bold tabular-nums">{range.done}</span>
                <span className="text-footnote font-medium text-ink-2">of {range.total} tasks done</span>
              </p>
              <p className="m-0 text-footnote font-medium text-ink-2">{range.note}</p>
            </SegmentedControlPanel>
          ))}
        </SegmentedControlRoot>
      </Stage>
      <Stage label="Inside an island" tone="surface">
        <div className="flex flex-col gap-2">
          <SegmentedControl aria-label="Order type" value={service} onValueChange={(value) => setService(String(value))} className="w-full sm:max-w-xs">
            <SegmentedControlItem value="dine-in">Dine in</SegmentedControlItem>
            <SegmentedControlItem value="takeaway">Takeaway</SegmentedControlItem>
          </SegmentedControl>
          <p className="m-0 px-1 text-footnote font-medium text-ink-2">
            {service === "dine-in" ? "Table 12 · served at the table" : "Ready for pickup in 20 min"}
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <SegmentedControl aria-label="Menu section" value={section} onValueChange={(value) => setSection(String(value))} className="w-full">
            {sections.map((name) => (
              <SegmentedControlItem key={name} value={name}>
                {name}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </div>
      </Stage>
    </Stages>
  )
}
