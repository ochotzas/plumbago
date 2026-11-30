import { Island } from "@plumbago/ui/island"
import { Separator } from "@plumbago/ui/separator"

export default function SeparatorDemo() {
  return (
    <Island className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h3 className="text-headline font-semibold text-ink">Casa Verde</h3>
        <p className="text-footnote text-ink-2">Seasonal Mediterranean, 42 seats</p>
      </div>
      <Separator />
      <p className="text-footnote text-ink-2">Open Tuesday to Sunday, 12:00 to 23:00.</p>
    </Island>
  )
}
