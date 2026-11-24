import { Button } from "@plumbago/ui/button"

export default function ButtonVariants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="plain">Plain</Button>
      <Button variant="destructive">Delete</Button>
    </div>
  )
}
