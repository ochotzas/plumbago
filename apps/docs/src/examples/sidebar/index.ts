import { PanelLeft } from "lucide-react"

export const icon = PanelLeft

export const aliases = ["nav", "navigation", "side menu"]

export const usage = `import { Sidebar, SidebarGroup, SidebarItem, SidebarItemIcon, SidebarItemLabel } from "@plumbago/ui/sidebar"

<Sidebar aria-label="Casa Verde">
  <SidebarGroup>
    <SidebarItem href="/tonight" active>
      <SidebarItemIcon>
        <Moon />
      </SidebarItemIcon>
      <SidebarItemLabel>Tonight</SidebarItemLabel>
    </SidebarItem>
  </SidebarGroup>
</Sidebar>`

export const examples = ["demo", "with-counts", "with-groups", "scrolling", "inside-an-island"]
