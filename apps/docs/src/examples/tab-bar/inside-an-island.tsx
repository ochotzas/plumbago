import { Island } from "@plumbago/ui/island"
import { TabBarItem, TabBarList, TabBarRoot } from "@plumbago/ui/tab-bar"
import { Calendar, CalendarDays, House, Settings } from "lucide-react"

export default function TabBarInsideAnIsland() {
  return (
    <Island className="w-full max-w-[390px] overflow-hidden p-0">
      <TabBarRoot defaultValue="today">
        <TabBarList aria-label="Main">
          <TabBarItem value="today" icon={<House strokeWidth={1.75} />}>
            Today
          </TabBarItem>
          <TabBarItem
            value="upcoming"
            icon={<CalendarDays strokeWidth={1.75} />}
            activeIcon={<Calendar strokeWidth={1.75} fill="currentColor" className="[&_path:last-child]:stroke-bg" />}
          >
            Upcoming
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
    </Island>
  )
}
