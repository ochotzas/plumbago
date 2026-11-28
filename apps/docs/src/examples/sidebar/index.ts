import { PanelLeft } from "lucide-react"

export const icon = PanelLeft

export const aliases = ["nav", "navigation", "side menu"]

export const usage = `import { Sidebar, SidebarGroup, SidebarGroupLabel, SidebarItem, SidebarItemIcon, SidebarItemLabel } from "@plumbago/ui/sidebar"

<Sidebar aria-label="Tasks">
  <SidebarGroup>
    <SidebarItem href="/today" active>
      <SidebarItemIcon>
        <Sun />
      </SidebarItemIcon>
      <SidebarItemLabel>Today</SidebarItemLabel>
    </SidebarItem>
  </SidebarGroup>
</Sidebar>`

export const examples = ["demo", "with-counts", "with-groups", "scrolling", "inside-an-island"]
