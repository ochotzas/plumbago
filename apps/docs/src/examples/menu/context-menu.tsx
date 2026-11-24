import { ContextMenu, ContextMenuContent, ContextMenuTrigger, MenuCheckboxItem, MenuItem, MenuSeparator } from "@plumbago/ui/menu"
import { useState } from "react"

export default function MenuContextMenu() {
  const [pinned, setPinned] = useState(false)
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex w-full max-w-sm flex-col gap-0.5 rounded-md bg-surface px-4 py-3">
        <span className="font-medium">Restock olive oil</span>
        <span className="text-footnote text-ink-2">{pinned ? "Pinned · " : ""}Right-click or long-press this task</span>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <MenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>
          Pin to top
        </MenuCheckboxItem>
        <MenuItem>Duplicate</MenuItem>
        <MenuSeparator />
        <MenuItem destructive>Delete task</MenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
