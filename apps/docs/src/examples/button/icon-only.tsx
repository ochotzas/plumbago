import { Button } from "@plumbago/ui/button"
import { Plus, SlidersHorizontal, X } from "lucide-react"

export default function ButtonIconOnly() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button size="icon" aria-label="Add dish">
        <Plus strokeWidth={1.75} aria-hidden="true" />
      </Button>
      <Button size="icon" variant="secondary" aria-label="Filter menu">
        <SlidersHorizontal strokeWidth={1.75} aria-hidden="true" />
      </Button>
      <Button size="icon-sm" variant="secondary" aria-label="Remove dish">
        <X strokeWidth={1.75} aria-hidden="true" />
      </Button>
    </div>
  )
}
