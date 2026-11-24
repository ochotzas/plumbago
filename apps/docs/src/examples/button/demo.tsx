import { Button } from "@plumbago/ui/button"

export default function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>Save changes</Button>
      <Button variant="secondary">Share</Button>
      <Button variant="plain">Cancel</Button>
    </div>
  )
}
