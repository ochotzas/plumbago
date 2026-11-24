import { Button } from "@plumbago/ui/button"
import { Island } from "@plumbago/ui/island"

export default function IslandContent() {
  return (
    <Island className="flex w-full max-w-md flex-col gap-4">
      <div className="flex flex-col gap-1">
        <span className="text-footnote font-medium text-ink-2">Covers tonight</span>
        <span className="text-stat font-semibold tabular-nums">86</span>
      </div>
      <div className="flex gap-3">
        <Button size="sm">Open floor plan</Button>
        <Button size="sm" variant="secondary">
          Export
        </Button>
      </div>
    </Island>
  )
}
