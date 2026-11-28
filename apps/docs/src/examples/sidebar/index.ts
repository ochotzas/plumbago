import { PanelLeft } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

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

export const notes: ExampleNote[] = [
  { example: "demo", text: "44 tall on a phone, 40 with a mouse", pointsTo: '[data-slot="sidebar-item"]:last-child', align: "start" },
  { example: "with-counts", text: "counts line up on the right, tabular", pointsTo: 'a:last-child [data-slot="sidebar-item-count"]', align: "end" },
]
