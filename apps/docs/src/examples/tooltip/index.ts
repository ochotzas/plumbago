import { MessageSquareMore } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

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

export const examples = ["demo", "toolbar", "truncated-text"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "hover for half a second. keyboard focus is instant", pointsTo: '[data-slot="tooltip-trigger"]', align: "start" },
  { example: "toolbar", text: "icon-only buttons get a tooltip and an aria-label", pointsTo: '[data-slot="tooltip-trigger"]:last-child', align: "end" },
  { example: "truncated-text", text: "cut off with an ellipsis, so the tooltip has the rest", pointsTo: '[data-slot="tooltip-trigger"]', align: "start" },
]
