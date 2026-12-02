import { Island, ListRow, ListRowChevron, ListRowSubtitle, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { ScrollFade } from "@plumbago/ui/scroll-fade"
import { TabBarContent, TabBarItem, TabBarList, TabBarPanel, TabBarRoot } from "@plumbago/ui/tab-bar"
import { Calendar, CalendarDays, House, Settings } from "lucide-react"
import type { ReactNode } from "react"

const today = [
  ["Order flour and yeast", "Before 10:00"],
  ["Update the lunch menu", "11:30"],
  ["Call the fish supplier", "13:00"],
  ["Count the cash drawer", "15:00"],
  ["Prep tomorrow's stock", "17:30"],
  ["Lock up and set the alarm", "22:00"],
]

const upcoming = [
  ["Staff meeting", "Monday"],
  ["Inventory count", "Friday"],
  ["Renew the food licence", "28 Nov"],
  ["Service the espresso machine", "2 Dec"],
]

const settings = [
  ["Notifications", "On"],
  ["Appearance", "Automatic"],
  ["Account", "hello@casaverde.example"],
]

function Screen({ title, children }: { title: string; children: ReactNode }) {
  return (
    <ScrollFade className="flex-1">
      <div className="flex flex-col gap-4 p-gutter">
        <h2 className="text-title1 font-bold">{title}</h2>
        <Island variant="list">{children}</Island>
      </div>
    </ScrollFade>
  )
}

export default function TabBarDemo() {
  return (
    <TabBarRoot defaultValue="today" className="h-[600px] w-full max-w-[390px] overflow-hidden rounded-xl border border-line">
      <TabBarContent>
        <TabBarPanel value="today">
          <Screen title="Today">
            {today.map(([title, time]) => (
              <ListRow key={title}>
                <ListRowText>
                  <ListRowTitle>{title}</ListRowTitle>
                  <ListRowSubtitle>{time}</ListRowSubtitle>
                </ListRowText>
              </ListRow>
            ))}
          </Screen>
        </TabBarPanel>
        <TabBarPanel value="upcoming">
          <Screen title="Upcoming">
            {upcoming.map(([title, when]) => (
              <ListRow key={title}>
                <ListRowText>
                  <ListRowTitle>{title}</ListRowTitle>
                </ListRowText>
                <ListRowValue>{when}</ListRowValue>
              </ListRow>
            ))}
          </Screen>
        </TabBarPanel>
        <TabBarPanel value="settings">
          <Screen title="Settings">
            {settings.map(([title, value]) => (
              <ListRow key={title} render={<button type="button" />}>
                <ListRowText>
                  <ListRowTitle>{title}</ListRowTitle>
                </ListRowText>
                <ListRowValue>
                  {value}
                  <ListRowChevron />
                </ListRowValue>
              </ListRow>
            ))}
          </Screen>
        </TabBarPanel>
      </TabBarContent>
      <TabBarList aria-label="Main" className="pb-[22px]">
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
  )
}
