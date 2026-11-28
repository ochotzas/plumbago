import { EllipsisVertical } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = EllipsisVertical

export const aliases = ["dropdown menu", "context menu", "actions"]

export const usage = `import { Menu, MenuContent, MenuItem, MenuTrigger } from "@plumbago/ui/menu"

<Menu>
  <MenuTrigger render={<Button variant="secondary" />}>Actions</MenuTrigger>
  <MenuContent>
    <MenuItem>Edit</MenuItem>
    <MenuItem destructive>Delete</MenuItem>
  </MenuContent>
</Menu>`

export const examples = ["demo", "radio-and-checkbox", "submenu", "context-menu"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "press ↓ on the trigger, then arrow through it", pointsTo: '[data-slot="menu-trigger"]', align: "start" },
  { example: "submenu", text: "→ opens a submenu, ← closes it", pointsTo: '[data-slot="menu-trigger"]', align: "end" },
]
