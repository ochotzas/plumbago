import { Separator } from "@plumbago/ui/separator"

export default function SeparatorVertical() {
  return (
    <div className="flex h-6 items-center gap-4 text-footnote font-medium text-ink-2">
      <span>Lunch</span>
      <Separator orientation="vertical" />
      <span>Dinner</span>
      <Separator orientation="vertical" />
      <span>Drinks</span>
    </div>
  )
}
