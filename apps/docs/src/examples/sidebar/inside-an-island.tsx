import { Island } from "@plumbago/ui/island"
import { Sidebar, SidebarGroup, SidebarItem, SidebarItemIcon, SidebarItemLabel } from "@plumbago/ui/sidebar"
import { CalendarDays, Inbox, Sun } from "lucide-react"

export default function SidebarInsideAnIsland() {
  return (
    <Island className="w-full max-w-xs p-3">
      <Sidebar aria-label="Tasks">
        <SidebarGroup>
          <SidebarItem href="#today" active>
            <SidebarItemIcon>
              <Sun strokeWidth={1.75} aria-hidden="true" />
            </SidebarItemIcon>
            <SidebarItemLabel>Today</SidebarItemLabel>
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
      </Sidebar>
    </Island>
  )
}
