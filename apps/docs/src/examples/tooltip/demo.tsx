import { Button } from "@plumbago/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@plumbago/ui/tooltip"
import { Printer } from "lucide-react"

export default function TooltipDemo() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button size="icon" variant="secondary" aria-label="Print menu" />}>
          <Printer strokeWidth={1.75} aria-hidden="true" />
        </TooltipTrigger>
        <TooltipContent>Print menu</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
