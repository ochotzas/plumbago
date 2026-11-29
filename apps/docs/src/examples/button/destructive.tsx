import { Button } from "@plumbago/ui/button"
import { Island } from "@plumbago/ui/island"

export default function ButtonDestructive() {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button variant="destructive">Delete section</Button>
        <Button variant="destructive-plain">Remove photo</Button>
      </div>
      <Island className="flex w-full flex-col gap-4 text-center">
        <div className="flex flex-col gap-1">
          <h3 className="text-headline font-semibold text-ink">Delete Fig tart?</h3>
          <p className="text-footnote text-ink-2">It leaves the menu and can't be ordered.</p>
        </div>
        <div className="flex flex-col gap-2">
          <Button variant="destructive-solid" size="lg" className="w-full">
            Delete dish
          </Button>
          <Button variant="plain" className="w-full">
            Cancel
          </Button>
        </div>
      </Island>
    </div>
  )
}
