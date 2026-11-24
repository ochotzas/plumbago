import { Button } from "@plumbago/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@plumbago/ui/tooltip"
import { Copy, Printer, Share, Trash2 } from "lucide-react"

const actions = [
  { label: "Duplicate", icon: Copy },
  { label: "Share", icon: Share },
  { label: "Print", icon: Printer },
  { label: "Delete", icon: Trash2 },
]

export default function TooltipToolbar() {
  return (
    <TooltipProvider>
      <div className="flex gap-2">
        {actions.map((action) => (
          <Tooltip key={action.label}>
            <TooltipTrigger render={<Button size="icon-sm" variant="secondary" aria-label={action.label} />}>
              <action.icon strokeWidth={1.75} aria-hidden="true" />
            </TooltipTrigger>
            <TooltipContent side="bottom">{action.label}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  )
}
