import { Separator } from "@plumbago/ui/separator"

export default function SeparatorDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h3 className="font-semibold">Casa Verde</h3>
        <p className="text-footnote text-ink-2">Seasonal Mediterranean, 42 seats</p>
      </div>
      <Separator />
      <p className="text-footnote text-ink-2">Open Tuesday to Sunday, 12:00 to 23:00.</p>
    </div>
  )
}
