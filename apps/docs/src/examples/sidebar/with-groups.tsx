import { Sidebar, SidebarGroup, SidebarGroupLabel, SidebarItem, SidebarItemCount, SidebarItemIcon, SidebarItemLabel } from "@plumbago/ui/sidebar"
import { CalendarDays, Home, Inbox, List, Settings, Sun } from "lucide-react"

export default function SidebarWithGroups() {
  return (
    <Sidebar aria-label="Tasks" className="w-60">
      <SidebarGroup>
        <SidebarGroupLabel>Views</SidebarGroupLabel>
        <SidebarItem href="#today" active>
          <SidebarItemIcon>
            <Sun strokeWidth={1.75} aria-hidden="true" />
          </SidebarItemIcon>
          <SidebarItemLabel>Today</SidebarItemLabel>
          <SidebarItemCount>4</SidebarItemCount>
        </SidebarItem>
        <SidebarItem href="#upcoming">
          <SidebarItemIcon>
            <CalendarDays strokeWidth={1.75} aria-hidden="true" />
          </SidebarItemIcon>
          <SidebarItemLabel>Upcoming</SidebarItemLabel>
        </SidebarItem>
        <SidebarItem href="#anytime">
          <SidebarItemIcon>
            <Inbox strokeWidth={1.75} aria-hidden="true" />
          </SidebarItemIcon>
          <SidebarItemLabel>Anytime</SidebarItemLabel>
        </SidebarItem>
      </SidebarGroup>
      <SidebarGroup>
        <SidebarGroupLabel>Lists</SidebarGroupLabel>
        <SidebarItem href="#home">
          <SidebarItemIcon>
            <Home strokeWidth={1.75} aria-hidden="true" />
          </SidebarItemIcon>
          <SidebarItemLabel>Home</SidebarItemLabel>
          <SidebarItemCount>3</SidebarItemCount>
        </SidebarItem>
        <SidebarItem href="#groceries">
          <SidebarItemIcon>
            <List strokeWidth={1.75} aria-hidden="true" />
          </SidebarItemIcon>
          <SidebarItemLabel>Groceries</SidebarItemLabel>
          <SidebarItemCount>7</SidebarItemCount>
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
