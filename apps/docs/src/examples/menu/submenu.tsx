import { Button } from "@plumbago/ui/button"
import { Menu, MenuContent, MenuItem, MenuRadioGroup, MenuRadioItem, MenuSub, MenuSubContent, MenuSubTrigger, MenuTrigger } from "@plumbago/ui/menu"
import { Layers, Printer } from "lucide-react"
import { useState } from "react"

const groupings = { none: "None", course: "Course", diet: "Diet" }

type Grouping = keyof typeof groupings

export default function MenuSubmenu() {
  const [grouping, setGrouping] = useState<Grouping>("course")
  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary" />}>Dishes</MenuTrigger>
      <MenuContent align="center" className="w-60">
        <MenuSub>
          <MenuSubTrigger icon={<Layers strokeWidth={1.75} aria-hidden="true" />} value={groupings[grouping]}>
            Group by
          </MenuSubTrigger>
          <MenuSubContent backLabel="Group by">
            <MenuRadioGroup value={grouping} onValueChange={setGrouping}>
              {Object.entries(groupings).map(([value, label]) => (
                <MenuRadioItem key={value} value={value}>
                  {label}
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
          </MenuSubContent>
        </MenuSub>
        <MenuItem icon={<Printer strokeWidth={1.75} aria-hidden="true" />}>Print menu</MenuItem>
      </MenuContent>
    </Menu>
  )
}
