import { Button } from "@plumbago/ui/button"
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@plumbago/ui/popover"
import { Separator } from "@plumbago/ui/separator"

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary" />}>Table 12</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Table 12</PopoverTitle>
        <PopoverDescription>Window, seats 4</PopoverDescription>
        <Separator />
        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-footnote">
          <dt className="text-ink-2">Seated</dt>
          <dd className="text-right tabular-nums">19:40</dd>
          <dt className="text-ink-2">Server</dt>
          <dd className="text-right">Jonas</dd>
          <dt className="text-ink-2">Bill so far</dt>
          <dd className="text-right tabular-nums">€86.50</dd>
        </dl>
      </PopoverContent>
    </Popover>
  )
}
