import { CountBadge, CountBadgeAnchor } from "@plumbago/ui/count-badge"
import { TabBarContent, TabBarItem, TabBarList, TabBarPanel, TabBarRoot } from "@plumbago/ui/tab-bar"
import { Calendar, CalendarDays, Folder, House, Settings } from "lucide-react"

export default function TabBarWithCountBadge() {
  return (
    <TabBarRoot defaultValue="today" className="h-72 w-full max-w-[390px] overflow-hidden rounded-xl border border-line">
      <TabBarContent>
        <TabBarPanel value="today" className="p-gutter text-title2 font-bold">
          Today
        </TabBarPanel>
        <TabBarPanel value="upcoming" className="p-gutter text-title2 font-bold">
          Upcoming
        </TabBarPanel>
        <TabBarPanel value="lists" className="p-gutter text-title2 font-bold">
          Lists
        </TabBarPanel>
        <TabBarPanel value="settings" className="p-gutter text-title2 font-bold">
          Settings
        </TabBarPanel>
      </TabBarContent>
      <TabBarList aria-label="Main" className="pb-[22px]">
        <TabBarItem
          value="today"
          icon={
            <CountBadgeAnchor>
              <House strokeWidth={1.75} />
              <CountBadge count={3} label="3 tasks due" className="translate-x-1/2 -translate-y-1/4" />
            </CountBadgeAnchor>
          }
        >
          Today
        </TabBarItem>
        <TabBarItem
          value="upcoming"
          icon={<CalendarDays strokeWidth={1.75} />}
          activeIcon={<Calendar strokeWidth={1.75} fill="currentColor" className="[&_path:last-child]:stroke-bg" />}
        >
          Upcoming
        </TabBarItem>
        <TabBarItem value="lists" icon={<Folder strokeWidth={1.75} />}>
          Lists
        </TabBarItem>
        <TabBarItem
          value="settings"
          icon={<Settings strokeWidth={1.75} />}
          activeIcon={<Settings strokeWidth={1.75} fill="currentColor" className="[&_circle]:fill-bg [&_circle]:stroke-bg" />}
        >
          Settings
        </TabBarItem>
      </TabBarList>
    </TabBarRoot>
  )
}
