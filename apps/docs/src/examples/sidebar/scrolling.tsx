import { ScrollFade } from "@plumbago/ui/scroll-fade"
import { Sidebar, SidebarGroup, SidebarGroupLabel, SidebarItem, SidebarItemCount, SidebarItemIcon, SidebarItemLabel } from "@plumbago/ui/sidebar"
import { BookOpen } from "lucide-react"

const lists = [
  ["Lunch menu", 14],
  ["Dinner menu", 24],
  ["Brunch", 11],
  ["Tasting menu", 7],
  ["Desserts", 9],
  ["Wine list", 38],
  ["Cocktails", 16],
  ["Kids menu", 6],
  ["Set lunch", 5],
  ["Private dining", 12],
  ["Terrace snacks", 8],
  ["Christmas menu", 10],
] as const

export default function SidebarScrolling() {
  return (
    <ScrollFade className="h-72 w-60">
      <Sidebar aria-label="Menus" className="py-3">
        <SidebarGroup>
          <SidebarGroupLabel>Menus</SidebarGroupLabel>
          {lists.map(([name, count], index) => (
            <SidebarItem key={name} href={`#${name}`} active={index === 0}>
              <SidebarItemIcon>
                <BookOpen strokeWidth={1.75} aria-hidden="true" />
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
