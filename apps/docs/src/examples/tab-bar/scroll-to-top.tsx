import { ScrollFade } from "@plumbago/ui/scroll-fade"
import { TabBarContent, TabBarItem, TabBarList, TabBarPanel, TabBarRoot } from "@plumbago/ui/tab-bar"
import { House, Settings } from "lucide-react"
import { useRef } from "react"

const tasks = Array.from({ length: 20 }, (_, index) => `Task ${index + 1}`)

export default function TabBarScrollToTop() {
  const todayScroller = useRef<HTMLDivElement>(null)

  function scrollTodayToTop() {
    todayScroller.current?.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <TabBarRoot defaultValue="today" className="h-80 w-full max-w-[390px] overflow-hidden rounded-xl border border-line">
      <TabBarContent>
        <TabBarPanel value="today">
          <ScrollFade viewportRef={todayScroller} className="flex-1">
            <ul className="flex flex-col p-gutter">
              {tasks.map((task) => (
                <li key={task} className="border-b border-line py-3 text-body font-medium last:border-b-0">
                  {task}
                </li>
              ))}
            </ul>
          </ScrollFade>
        </TabBarPanel>
        <TabBarPanel value="settings" className="p-gutter text-title2 font-bold">
          Settings
        </TabBarPanel>
      </TabBarContent>
      <TabBarList aria-label="Main" className="pb-[22px]">
        <TabBarItem value="today" icon={<House strokeWidth={1.75} />} onReselect={scrollTodayToTop}>
          Today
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
