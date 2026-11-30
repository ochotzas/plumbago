import { Island } from "@plumbago/ui/island"
import { Sidebar, SidebarGroup, SidebarItem, SidebarItemIcon, SidebarItemLabel } from "@plumbago/ui/sidebar"
import { BookOpen, CalendarDays, Moon } from "lucide-react"

export default function SidebarInsideAnIsland() {
  return (
    <Island className="w-full max-w-xs p-3">
      <Sidebar aria-label="Casa Verde">
        <SidebarGroup>
          <SidebarItem href="#tonight" active>
            <SidebarItemIcon>
              <Moon strokeWidth={1.75} aria-hidden="true" />
            </SidebarItemIcon>
            <SidebarItemLabel>Tonight</SidebarItemLabel>
          </SidebarItem>
          <SidebarItem href="#reservations">
            <SidebarItemIcon>
              <CalendarDays strokeWidth={1.75} aria-hidden="true" />
            </SidebarItemIcon>
            <SidebarItemLabel>Reservations</SidebarItemLabel>
          </SidebarItem>
          <SidebarItem href="#menu">
            <SidebarItemIcon>
              <BookOpen strokeWidth={1.75} aria-hidden="true" />
            </SidebarItemIcon>
            <SidebarItemLabel>Menu</SidebarItemLabel>
          </SidebarItem>
        </SidebarGroup>
      </Sidebar>
    </Island>
  )
}
