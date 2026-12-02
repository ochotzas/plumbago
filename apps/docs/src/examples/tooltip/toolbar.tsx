import { Button } from "@plumbago/ui/button"
import { TooltipGroup, TooltipProvider, TooltipTrigger } from "@plumbago/ui/tooltip"
import { Copy, Printer, Share, Trash2 } from "lucide-react"

const actions = [
  { label: "Duplicate", icon: Copy },
  { label: "Share with staff", icon: Share },
  { label: "Print", icon: Printer },
  { label: "Delete menu", icon: Trash2 },
]

export default function TooltipToolbar() {
  return (
    <TooltipProvider>
      <TooltipGroup side="bottom">
        <div className="flex gap-2">
          {actions.map((action) => (
            <TooltipTrigger key={action.label} label={action.label} render={<Button size="icon-sm" variant="secondary" aria-label={action.label} />}>
              <action.icon strokeWidth={1.75} aria-hidden="true" />
            </TooltipTrigger>
          ))}
        </div>
      </TooltipGroup>
    </TooltipProvider>
  )
}
