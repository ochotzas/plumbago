import { Button } from "@plumbago/ui/button"
import { Plus, Share } from "lucide-react"

export default function ButtonWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>
        <Plus strokeWidth={1.75} aria-hidden="true" />
        Add dish
      </Button>
      <Button variant="secondary">
        <Share strokeWidth={1.75} aria-hidden="true" />
        Share menu
      </Button>
    </div>
  )
}
