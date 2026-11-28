import { MessageSquareDashed } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = MessageSquareDashed

export const aliases = ["popup", "infotip", "hover card"]

export const usage = `import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@plumbago/ui/popover"

<Popover>
  <PopoverTrigger render={<Button variant="secondary" />}>Table 12</PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>Table 12</PopoverTitle>
    ...
  </PopoverContent>
</Popover>`

export const examples = ["demo", "short-form", "infotip"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "esc closes it and focus goes back to the trigger", pointsTo: '[data-slot="popover-trigger"]', align: "start" },
  { example: "infotip", text: "it opens on hover, aimed at the icon", pointsTo: '[data-slot="popover-trigger"]', align: "end" },
]
