import { EllipsisVertical } from "lucide-react"

export const icon = EllipsisVertical

export const aliases = ["dropdown menu", "context menu", "actions"]

export const usage = `import { Menu, MenuContent, MenuItem, MenuTrigger } from "@plumbago/ui/menu"

<Menu>
  <MenuTrigger render={<Button variant="secondary" />}>Actions</MenuTrigger>
  <MenuContent>
    <MenuItem>Edit</MenuItem>
    <MenuItem destructive>Delete dish</MenuItem>
  </MenuContent>
</Menu>`

export const examples = ["demo", "radio-and-checkbox", "submenu", "context-menu"]
