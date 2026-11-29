import { RectangleEllipsis } from "lucide-react"

export const icon = RectangleEllipsis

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
