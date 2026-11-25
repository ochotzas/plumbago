import { Sidebar, SidebarGroup, SidebarItem, SidebarItemIcon, SidebarItemLabel } from "@plumbago/ui/sidebar"
import { CalendarDays, Inbox, Settings, Sun } from "lucide-react"
import { useState } from "react"

const views = [
  { id: "today", title: "Today", icon: Sun, summary: "Four tasks due today." },
  { id: "upcoming", title: "Upcoming", icon: CalendarDays, summary: "Nine tasks over the next week." },
  { id: "anytime", title: "Anytime", icon: Inbox, summary: "Twelve tasks with no date." },
  { id: "settings", title: "Settings", icon: Settings, summary: "Notifications, theme and account." },
]

export default function SidebarDemo() {
  const [view, setView] = useState(views[0])

  return (
    <div className="grid w-full gap-6 sm:grid-cols-[220px_1fr]">
      <Sidebar aria-label="Tasks">
        <SidebarGroup>
          {views.map((item) => (
            <SidebarItem
              key={item.id}
              href={`#${item.id}`}
              active={item === view}
              onClick={(event) => {
                event.preventDefault()
                setView(item)
              }}
            >
              <SidebarItemIcon>
                <item.icon strokeWidth={1.75} aria-hidden="true" />
              </SidebarItemIcon>
              <SidebarItemLabel>{item.title}</SidebarItemLabel>
            </SidebarItem>
          ))}
        </SidebarGroup>
      </Sidebar>
      <main className="rounded-lg bg-surface p-6">
        <h2 className="text-title1 font-bold text-ink">{view?.title}</h2>
        <p className="mt-2 text-body text-ink-2">{view?.summary}</p>
      </main>
    </div>
  )
}
