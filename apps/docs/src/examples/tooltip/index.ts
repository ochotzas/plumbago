import { MessageSquareMore } from "lucide-react"

export const icon = MessageSquareMore

export const aliases = ["hint", "title"]

export const usage = `import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@plumbago/ui/tooltip"

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger render={<Button size="icon" variant="secondary" aria-label="Print menu" />}>
      <Printer />
    </TooltipTrigger>
    <TooltipContent>Print menu</TooltipContent>
  </Tooltip>
</TooltipProvider>`

export const examples = ["demo", "toolbar", "on-a-menu-button", "truncated-text"]
