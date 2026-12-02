import { TabBarItem, TabBarList, TabBarRoot } from "@plumbago/ui/tab-bar"
import { Calendar, CalendarDays, House, Settings } from "lucide-react"
import { type MouseEvent, useState } from "react"

export default function TabBarAsLinks() {
  const [path, setPath] = useState("/upcoming")

  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    setPath(event.currentTarget.pathname)
  }

  return (
    <TabBarRoot value={path} className="w-full max-w-[390px] overflow-hidden rounded-xl border border-line">
      <TabBarList aria-label="Main" activateOnFocus={false}>
        <TabBarItem value="/today" nativeButton={false} render={<a href="/today" onClick={navigate} />} icon={<House strokeWidth={1.75} />}>
          Today
        </TabBarItem>
        <TabBarItem
          value="/upcoming"
          nativeButton={false}
          render={<a href="/upcoming" onClick={navigate} />}
          icon={<CalendarDays strokeWidth={1.75} />}
          activeIcon={<Calendar strokeWidth={1.75} fill="currentColor" className="[&_path:last-child]:stroke-bg" />}
        >
          Upcoming
        </TabBarItem>
        <TabBarItem
          value="/settings"
          nativeButton={false}
          render={<a href="/settings" onClick={navigate} />}
          icon={<Settings strokeWidth={1.75} />}
          activeIcon={<Settings strokeWidth={1.75} fill="currentColor" className="[&_circle]:fill-bg [&_circle]:stroke-bg" />}
        >
          Settings
        </TabBarItem>
      </TabBarList>
    </TabBarRoot>
  )
}
