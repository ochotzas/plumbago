import { Spinner } from "@plumbago/ui/spinner"

export default function SpinnerWithLabel() {
  return (
    <div role="status" className="flex items-center gap-2 text-footnote text-ink-2">
      <Spinner aria-hidden="true" />
      Saving changes…
    </div>
  )
}
