import { Sidebar, SidebarGroup, SidebarGroupLabel, SidebarItem, SidebarItemCount, SidebarItemIcon, SidebarItemLabel } from "@plumbago/ui/sidebar"
import { BookOpen, CalendarDays, Moon, Settings, Utensils, Wine } from "lucide-react"

export default function SidebarWithGroups() {
  return (
    <Sidebar aria-label="Casa Verde" className="w-60">
      <SidebarGroup>
        <SidebarGroupLabel>Service</SidebarGroupLabel>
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
      </SidebarGroup>
      <SidebarGroup>
        <SidebarGroupLabel>Menus</SidebarGroupLabel>
        <SidebarItem href="#lunch">
          <SidebarItemIcon>
            <Utensils strokeWidth={1.75} aria-hidden="true" />
          </SidebarItemIcon>
          <SidebarItemLabel>Lunch menu</SidebarItemLabel>
          <SidebarItemCount>14</SidebarItemCount>
        </SidebarItem>
        <SidebarItem href="#dinner">
          <SidebarItemIcon>
            <BookOpen strokeWidth={1.75} aria-hidden="true" />
          </SidebarItemIcon>
          <SidebarItemLabel>Dinner menu</SidebarItemLabel>
          <SidebarItemCount>24</SidebarItemCount>
        </SidebarItem>
        <SidebarItem href="#wine">
          <SidebarItemIcon>
            <Wine strokeWidth={1.75} aria-hidden="true" />
          </SidebarItemIcon>
          <SidebarItemLabel>Wine list</SidebarItemLabel>
          <SidebarItemCount>38</SidebarItemCount>
        </SidebarItem>
      </SidebarGroup>
      <SidebarGroup>
        <SidebarItem href="#settings">
          <SidebarItemIcon>
            <Settings strokeWidth={1.75} aria-hidden="true" />
          </SidebarItemIcon>
          <SidebarItemLabel>Settings</SidebarItemLabel>
        </SidebarItem>
      </SidebarGroup>
    </Sidebar>
  )
}
