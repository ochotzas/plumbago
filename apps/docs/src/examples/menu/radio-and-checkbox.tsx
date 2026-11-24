import { Button } from "@plumbago/ui/button"
import { Menu, MenuCheckboxItem, MenuContent, MenuGroup, MenuGroupLabel, MenuRadioGroup, MenuRadioItem, MenuSeparator, MenuTrigger } from "@plumbago/ui/menu"
import { SlidersHorizontal } from "lucide-react"
import { useState } from "react"

const sorts = [
  { value: "newest", label: "Newest" },
  { value: "name", label: "Name", subtitle: "A to Z" },
  { value: "price", label: "Price", subtitle: "Low to high" },
  { value: "popular", label: "Popularity", subtitle: "Most ordered this week" },
]

export default function MenuRadioAndCheckbox() {
  const [sort, setSort] = useState("newest")
  const [showSoldOut, setShowSoldOut] = useState(true)
  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary" />}>
        <SlidersHorizontal strokeWidth={1.75} aria-hidden="true" />
        View
      </MenuTrigger>
      <MenuContent align="center" className="w-66">
        <MenuGroup>
          <MenuGroupLabel>Sort by</MenuGroupLabel>
          <MenuRadioGroup value={sort} onValueChange={setSort}>
            {sorts.map((option) => (
              <MenuRadioItem key={option.value} value={option.value} subtitle={option.subtitle}>
                {option.label}
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        </MenuGroup>
        <MenuSeparator />
        <MenuCheckboxItem checked={showSoldOut} onCheckedChange={setShowSoldOut}>
          Show sold out
        </MenuCheckboxItem>
      </MenuContent>
    </Menu>
  )
}
