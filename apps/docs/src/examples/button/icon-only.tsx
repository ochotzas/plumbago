import { Button } from "@plumbago/ui/button"
import { Ellipsis, Plus } from "lucide-react"

export default function ButtonIconOnly() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button size="icon" aria-label="Add dish">
        <Plus strokeWidth={1.75} aria-hidden="true" />
      </Button>
      <Button size="icon" variant="secondary" aria-label="More actions">
        <Ellipsis strokeWidth={1.75} aria-hidden="true" />
      </Button>
      <Button size="icon-sm" variant="secondary" aria-label="More actions">
        <Ellipsis strokeWidth={1.75} aria-hidden="true" />
      </Button>
    </div>
  )
}
