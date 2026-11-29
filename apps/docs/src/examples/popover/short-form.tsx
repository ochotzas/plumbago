import { BlurSwap } from "@plumbago/lib/blur-swap"
import { Button } from "@plumbago/ui/button"
import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@plumbago/ui/popover"
import { Stepper } from "@plumbago/ui/stepper"
import { useState } from "react"

export default function PopoverShortForm() {
  const [open, setOpen] = useState(false)
  const [guests, setGuests] = useState(4)
  const [draft, setDraft] = useState(4)

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        if (next) setDraft(guests)
        setOpen(next)
      }}
    >
      <PopoverTrigger render={<Button variant="secondary" />}>
        <BlurSwap text={`${guests} guests`} live className="tabular-nums" />
      </PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Party size</PopoverTitle>
        <PopoverDescription>Table 12 seats up to 6.</PopoverDescription>
        <div className="flex items-center justify-between gap-4">
          <span className="text-body text-ink">Guests</span>
          <Stepper label="Guests" value={draft} min={1} max={6} onValueChange={(value) => setDraft(value ?? 1)} />
        </div>
        <div className="flex gap-2 *:flex-1">
          <PopoverClose render={<Button size="sm" variant="secondary" />}>Cancel</PopoverClose>
          <Button
            size="sm"
            onClick={() => {
              setGuests(draft)
              setOpen(false)
            }}
          >
            Save
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
