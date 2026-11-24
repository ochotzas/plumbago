import { Button } from "@plumbago/ui/button"
import { Island } from "@plumbago/ui/island"

export default function ButtonInsideAnIsland() {
  return (
    <Island className="flex w-full max-w-md flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h3 className="font-semibold">Autumn menu</h3>
        <p className="text-footnote text-ink-2">14 dishes, last edited today at 9:40.</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button size="sm">Publish</Button>
        <Button size="sm" variant="secondary">
          Duplicate
        </Button>
        <Button size="sm" variant="secondary" disabled>
          Archive
        </Button>
      </div>
    </Island>
  )
}
