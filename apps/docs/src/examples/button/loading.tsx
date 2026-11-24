import { Button } from "@plumbago/ui/button"

export default function ButtonLoading() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button loading>Publishing</Button>
      <Button variant="secondary" loading>
        Saving
      </Button>
    </div>
  )
}
