import { Separator } from "@plumbago/ui/separator"

export default function SeparatorVertical() {
  return (
    <div className="flex flex-col gap-1">
      <h3 className="text-headline font-semibold text-ink">Casa Verde</h3>
      <div className="flex h-4 items-center gap-2.5 text-footnote text-ink-2">
        <span>Mediterranean</span>
        <Separator orientation="vertical" />
        <span>€€</span>
        <Separator orientation="vertical" />
        <span className="tabular-nums">0.8 km</span>
      </div>
    </div>
  )
}
