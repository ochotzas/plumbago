import { Island, IslandLabel, ListRow, ListRowChevron, ListRowIcon, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { CookingPot, CupSoda, Flame, Leaf } from "lucide-react"

const sections = [
  { href: "#starters", title: "Starters", count: 8, icon: Leaf },
  { href: "#mains", title: "Mains", count: 14, icon: CookingPot },
  { href: "#grill", title: "From the grill", count: 6, icon: Flame },
  { href: "#drinks", title: "Drinks", count: 22, icon: CupSoda },
]

export default function IslandDemo() {
  return (
    <div className="w-full max-w-md">
      <IslandLabel>Menu</IslandLabel>
      <Island variant="list">
        {sections.map((section) => (
          <ListRow key={section.href} render={<a href={section.href} />}>
            <ListRowIcon>
              <section.icon strokeWidth={1.75} aria-hidden="true" />
            </ListRowIcon>
            <ListRowText>
              <ListRowTitle>{section.title}</ListRowTitle>
            </ListRowText>
            <ListRowValue>
              {section.count}
              <ListRowChevron />
            </ListRowValue>
          </ListRow>
        ))}
      </Island>
    </div>
  )
}
