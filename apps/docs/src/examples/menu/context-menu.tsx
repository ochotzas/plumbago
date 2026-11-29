import { ContextMenu, ContextMenuContent, ContextMenuTrigger, MenuCheckboxItem, MenuItem, MenuSeparator } from "@plumbago/ui/menu"
import { useState } from "react"

export default function MenuContextMenu() {
  const [pinned, setPinned] = useState(false)
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex w-full max-w-80 flex-col gap-0.5 rounded-md bg-surface px-4 py-3">
        <span className="font-medium">Fig tart</span>
        <span className="text-footnote text-ink-2">{pinned ? "Featured · " : ""}Right-click or long-press this dish</span>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <MenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>
          Feature on menu
        </MenuCheckboxItem>
        <MenuItem>Duplicate</MenuItem>
        <MenuSeparator />
        <MenuItem destructive>Delete dish</MenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
