import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@plumbago/ui/popover"
import { Info } from "lucide-react"

export default function PopoverInfotip() {
  return (
    <div className="flex items-center gap-2 font-medium">
      Service charge
      <Popover>
        <PopoverTrigger
          openOnHover
          aria-label="About the service charge"
          className="relative grid size-6 place-items-center rounded-full text-ink-2 after:absolute after:-inset-2.5 hover:text-ink"
        >
          <Info className="size-5" strokeWidth={1.75} aria-hidden="true" />
        </PopoverTrigger>
        <PopoverContent side="top">
          <PopoverTitle>12.5% on tables of 6 or more</PopoverTitle>
          <PopoverDescription>Added to the bill automatically and shared with the whole team.</PopoverDescription>
        </PopoverContent>
      </Popover>
    </div>
  )
}
