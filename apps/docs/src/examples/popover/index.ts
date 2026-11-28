import { MessageSquareDashed } from "lucide-react"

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
