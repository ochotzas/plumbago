import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle } from "@plumbago/ui/island"
import { Tag } from "@plumbago/ui/tag"
import { Check, Clock } from "lucide-react"
import { useState } from "react"

const startingMenus = [
  { id: "tasting", name: "Tasting menu, seven courses", when: "Friday and Saturday", live: true },
  { id: "autumn", name: "Autumn dessert menu", when: "Starts next week", live: false },
  { id: "brunch", name: "Weekend brunch", when: "Saturday and Sunday", live: true },
]

export default function TagInListRows() {
  const [menus, setMenus] = useState(startingMenus)

  const toggle = (id: string) => {
    setMenus((current) => current.map((menu) => (menu.id === id ? { ...menu, live: !menu.live } : menu)))
  }

  return (
    <Island variant="list" className="w-full max-w-md">
      {menus.map((menu) => (
        <ListRow key={menu.id} render={<button type="button" />} onClick={() => toggle(menu.id)}>
          <ListRowText>
            <ListRowTitle>{menu.name}</ListRowTitle>
            <ListRowSubtitle>{menu.when}</ListRowSubtitle>
          </ListRowText>
          {menu.live ? (
            <Tag variant="success" icon={<Check strokeWidth={2} aria-hidden="true" />}>
              Live
            </Tag>
          ) : (
            <Tag variant="warning" icon={<Clock strokeWidth={2} aria-hidden="true" />}>
              Soon
            </Tag>
          )}
        </ListRow>
      ))}
    </Island>
  )
}
