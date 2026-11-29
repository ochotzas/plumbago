import { Button } from "@plumbago/ui/button"

export default function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3">
      <Button>Publish menu</Button>
      <Button variant="secondary">Preview</Button>
      <Button variant="plain">Cancel</Button>
    </div>
  )
}
