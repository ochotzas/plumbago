import { BlurSwap } from "@plumbago/lib/blur-swap"
import { SegmentedControl, SegmentedControlItem } from "@plumbago/ui/segmented-control"
import { useState } from "react"

export default function SegmentedControlDemo() {
  const [service, setService] = useState("dine-in")
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <SegmentedControl aria-label="Order type" value={service} onValueChange={(value) => setService(String(value))} className="w-full">
        <SegmentedControlItem value="dine-in">Dine in</SegmentedControlItem>
        <SegmentedControlItem value="takeaway">Takeaway</SegmentedControlItem>
      </SegmentedControl>
      <BlurSwap
        text={service === "dine-in" ? "Table 12 · served at the table" : "Ready for pickup in 20 min"}
        live
        className="px-1 text-footnote font-medium text-ink-2"
      />
    </div>
  )
}
