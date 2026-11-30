import { Sidebar, SidebarGroup, SidebarItem, SidebarItemCount, SidebarItemIcon, SidebarItemLabel } from "@plumbago/ui/sidebar"
import { BookOpen, CalendarDays, Moon } from "lucide-react"

export default function SidebarWithCounts() {
  return (
    <Sidebar aria-label="Casa Verde" className="w-60">
      <SidebarGroup>
        <SidebarItem href="#tonight" active>
          <SidebarItemIcon>
            <Moon strokeWidth={1.75} aria-hidden="true" />
          </SidebarItemIcon>
          <SidebarItemLabel>Tonight</SidebarItemLabel>
          <SidebarItemCount>86</SidebarItemCount>
        </SidebarItem>
        <SidebarItem href="#reservations">
          <SidebarItemIcon>
            <CalendarDays strokeWidth={1.75} aria-hidden="true" />
          </SidebarItemIcon>
          <SidebarItemLabel>Reservations</SidebarItemLabel>
          <SidebarItemCount>12</SidebarItemCount>
        </SidebarItem>
        <SidebarItem href="#menu">
          <SidebarItemIcon>
            <BookOpen strokeWidth={1.75} aria-hidden="true" />
          </SidebarItemIcon>
          <SidebarItemLabel>Menu</SidebarItemLabel>
          <SidebarItemCount>24</SidebarItemCount>
        </SidebarItem>
      </SidebarGroup>
    </Sidebar>
  )
}
