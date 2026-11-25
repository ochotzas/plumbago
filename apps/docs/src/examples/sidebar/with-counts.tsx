import { Sidebar, SidebarGroup, SidebarItem, SidebarItemCount, SidebarItemIcon, SidebarItemLabel } from "@plumbago/ui/sidebar"
import { CalendarDays, Inbox, Sun } from "lucide-react"

export default function SidebarWithCounts() {
  return (
    <Sidebar aria-label="Tasks" className="w-60">
      <SidebarGroup>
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
          <SidebarItemCount>9</SidebarItemCount>
        </SidebarItem>
        <SidebarItem href="#anytime">
          <SidebarItemIcon>
            <Inbox strokeWidth={1.75} aria-hidden="true" />
          </SidebarItemIcon>
          <SidebarItemLabel>Anytime</SidebarItemLabel>
          <SidebarItemCount>12</SidebarItemCount>
        </SidebarItem>
      </SidebarGroup>
    </Sidebar>
  )
}
