import { Button } from "@plumbago/ui/button"

export default function ButtonDisabled() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button disabled>Publish menu</Button>
        <Button variant="secondary" disabled>
          Preview
        </Button>
      </div>
      <p className="text-footnote text-ink-2">Add at least one dish to publish.</p>
    </div>
  )
}
