import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { ScrollFade } from "@plumbago/ui/scroll-fade"
import { TabBarContent, TabBarItem, TabBarList, TabBarPanel, TabBarRoot } from "@plumbago/ui/tab-bar"
import { CalendarCheck, Settings } from "lucide-react"
import { useRef } from "react"

const bookings = [
  ["12:00", "Marta Rossi", "2 guests"],
  ["12:15", "Jonas Weber", "4 guests"],
  ["12:30", "Ana Lima", "2 guests"],
  ["12:45", "Tom Okafor", "6 guests"],
  ["13:00", "Lucía Fernández", "3 guests"],
  ["13:15", "Henrik Dahl", "2 guests"],
  ["13:30", "Priya Nair", "5 guests"],
  ["13:45", "Sam Carter", "2 guests"],
  ["19:00", "Elena Petrova", "4 guests"],
  ["19:15", "Yusuf Demir", "2 guests"],
  ["19:30", "Claire Dubois", "8 guests"],
  ["20:00", "Kenji Sato", "2 guests"],
]

export default function TabBarScrollToTop() {
  const bookingsScroller = useRef<HTMLDivElement>(null)

  function scrollBookingsToTop() {
    bookingsScroller.current?.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <TabBarRoot defaultValue="bookings" className="h-96 w-full max-w-[390px] overflow-hidden rounded-xl border border-line">
      <TabBarContent>
        <TabBarPanel value="bookings">
          <ScrollFade viewportRef={bookingsScroller} className="flex-1">
            <div className="flex flex-col gap-4 p-gutter">
              <h2 className="text-title1 font-bold">Bookings</h2>
              <Island variant="list">
                {bookings.map(([time, name, party]) => (
                  <ListRow key={name}>
                    <ListRowText>
                      <ListRowTitle>{name}</ListRowTitle>
                      <ListRowSubtitle>{party}</ListRowSubtitle>
                    </ListRowText>
                    <ListRowValue className="tabular-nums">{time}</ListRowValue>
                  </ListRow>
                ))}
              </Island>
            </div>
          </ScrollFade>
        </TabBarPanel>
        <TabBarPanel value="settings" className="p-gutter text-title1 font-bold">
          Settings
        </TabBarPanel>
      </TabBarContent>
      <TabBarList aria-label="Main" className="pb-[22px]">
        <TabBarItem
          value="bookings"
          icon={<CalendarCheck strokeWidth={1.75} />}
          activeIcon={<CalendarCheck strokeWidth={1.75} fill="currentColor" className="[&_path:last-child]:stroke-bg" />}
          onReselect={scrollBookingsToTop}
        >
          Bookings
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
