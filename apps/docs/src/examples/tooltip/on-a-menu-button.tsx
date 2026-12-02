import { Button } from "@plumbago/ui/button"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@plumbago/ui/menu"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@plumbago/ui/tooltip"
import { Copy, Ellipsis, Printer, Trash2 } from "lucide-react"
import { useState } from "react"

export default function TooltipOnAMenuButton() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <TooltipProvider>
      <Menu open={menuOpen} onOpenChange={setMenuOpen}>
        <Tooltip disabled={menuOpen}>
          <TooltipTrigger render={<MenuTrigger render={<Button size="icon" variant="secondary" aria-label="More actions" />} />}>
            <Ellipsis strokeWidth={1.75} aria-hidden="true" />
          </TooltipTrigger>
          <TooltipContent>More actions</TooltipContent>
        </Tooltip>
        <MenuContent align="end">
          <MenuItem icon={<Copy strokeWidth={1.75} aria-hidden="true" />}>Duplicate menu</MenuItem>
          <MenuItem icon={<Printer strokeWidth={1.75} aria-hidden="true" />}>Print</MenuItem>
          <MenuItem icon={<Trash2 strokeWidth={1.75} aria-hidden="true" />} destructive>
            Delete menu
          </MenuItem>
        </MenuContent>
      </Menu>
    </TooltipProvider>
  )
}
