import { PanelBottom } from "lucide-react"
import type { ExampleNote } from "../../site/content.ts"

export const icon = PanelBottom

export const aliases = ["tabs", "bottom navigation", "tab navigation"]

export const usage = `import { TabBarContent, TabBarItem, TabBarList, TabBarPanel, TabBarRoot } from "@plumbago/ui/tab-bar"

<TabBarRoot defaultValue="today" className="h-dvh">
  <TabBarContent>
    <TabBarPanel value="today">Today</TabBarPanel>
    <TabBarPanel value="upcoming">Upcoming</TabBarPanel>
  </TabBarContent>
  <TabBarList aria-label="Main">
    <TabBarItem value="today" icon={<House />}>Today</TabBarItem>
    <TabBarItem value="upcoming" icon={<CalendarDays />}>Upcoming</TabBarItem>
  </TabBarList>
</TabBarRoot>`

export const examples = ["demo", "with-count-badge", "scroll-to-top", "as-links", "inside-an-island"]

export const notes: ExampleNote[] = [
  { example: "demo", text: "tap a tab. the highlight slides, the screen blurs in", pointsTo: '[data-slot="tab-bar-indicator"]', align: "start" },
  { example: "scroll-to-top", text: "tap the tab you're on. the list scrolls to the top", pointsTo: '[data-slot="tab-bar-item"]', align: "end" },
]
