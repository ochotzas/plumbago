import { SegmentedControl, SegmentedControlItem } from "@plumbago/ui/segmented-control"

export default function SegmentedControlDisabled() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <SegmentedControl aria-label="Order type" defaultValue="pickup" className="w-full">
        <SegmentedControlItem value="pickup">Pickup</SegmentedControlItem>
        <SegmentedControlItem value="delivery" disabled aria-describedby="delivery-note">
          Delivery
        </SegmentedControlItem>
      </SegmentedControl>
      <p id="delivery-note" className="px-1 text-footnote font-medium text-ink-2">
        Delivery opens again at 18:00.
      </p>
    </div>
  )
}
