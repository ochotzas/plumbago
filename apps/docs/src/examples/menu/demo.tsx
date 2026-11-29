import { Button } from "@plumbago/ui/button"
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@plumbago/ui/menu"
import { CalendarDays, Copy, Ellipsis, Pencil, Trash2 } from "lucide-react"

export default function MenuDemo() {
  return (
    <Menu>
      <MenuTrigger render={<Button size="icon" variant="secondary" aria-label="Dish actions" />}>
        <Ellipsis strokeWidth={1.75} aria-hidden="true" />
      </MenuTrigger>
      <MenuContent align="center">
        <MenuItem icon={<Pencil strokeWidth={1.75} aria-hidden="true" />} shortcut="⌘E">
          Edit dish
        </MenuItem>
        <MenuItem icon={<Copy strokeWidth={1.75} aria-hidden="true" />} shortcut="⌘D">
          Duplicate
        </MenuItem>
        <MenuItem icon={<CalendarDays strokeWidth={1.75} aria-hidden="true" />} value="Fri">
          Available until
        </MenuItem>
        <MenuSeparator />
        <MenuItem icon={<Trash2 strokeWidth={1.75} aria-hidden="true" />} destructive>
          Delete dish
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}
