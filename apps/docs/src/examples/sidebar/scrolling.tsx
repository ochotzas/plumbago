import { ScrollFade } from "@plumbago/ui/scroll-fade"
import { Sidebar, SidebarGroup, SidebarGroupLabel, SidebarItem, SidebarItemCount, SidebarItemIcon, SidebarItemLabel } from "@plumbago/ui/sidebar"
import { List } from "lucide-react"

const lists = [
  ["Home", 3],
  ["Groceries", 7],
  ["Work", 12],
  ["Trip to Lisbon", 5],
  ["Birthday party", 8],
  ["Books to read", 14],
  ["Garden", 2],
  ["Gift ideas", 6],
  ["Car", 1],
  ["Taxes", 4],
  ["Recipes", 9],
  ["Renovation", 11],
] as const

export default function SidebarScrolling() {
  return (
    <ScrollFade className="h-72 w-60">
      <Sidebar aria-label="Lists" className="py-3">
        <SidebarGroup>
          <SidebarGroupLabel>Lists</SidebarGroupLabel>
          {lists.map(([name, count], index) => (
            <SidebarItem key={name} href={`#${name}`} active={index === 0}>
              <SidebarItemIcon>
                <List strokeWidth={1.75} aria-hidden="true" />
              </SidebarItemIcon>
              <SidebarItemLabel>{name}</SidebarItemLabel>
              <SidebarItemCount>{count}</SidebarItemCount>
            </SidebarItem>
          ))}
        </SidebarGroup>
      </Sidebar>
    </ScrollFade>
  )
}
