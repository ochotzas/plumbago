import { BlurSwap } from "@plumbago/lib/blur-swap"
import { Sidebar, SidebarGroup, SidebarItem, SidebarItemIcon, SidebarItemLabel } from "@plumbago/ui/sidebar"
import { BookOpen, CalendarDays, Moon, Settings, Users } from "lucide-react"
import { useState } from "react"

const views = [
  { id: "tonight", title: "Tonight", icon: Moon, summary: "86 covers booked, 12 tables free after 21:30." },
  { id: "reservations", title: "Reservations", icon: CalendarDays, summary: "41 bookings this week, Saturday is full." },
  { id: "menu", title: "Menu", icon: BookOpen, summary: "24 dishes on the menu, two sold out." },
  { id: "staff", title: "Staff", icon: Users, summary: "Nine people on tonight's rota." },
  { id: "settings", title: "Settings", icon: Settings, summary: "Opening hours, tables and receipts." },
]

export default function SidebarDemo() {
  const [view, setView] = useState(views[0])

  return (
    <div className="grid w-full gap-6 sm:grid-cols-[220px_1fr]">
      <Sidebar aria-label="Casa Verde">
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
        <h2 className="text-title1 font-bold text-ink">
          <BlurSwap text={view?.title ?? ""} />
        </h2>
        <p className="mt-2 text-body text-ink-2">
          <BlurSwap text={view?.summary ?? ""} className="whitespace-normal [&>*]:whitespace-normal" />
        </p>
      </main>
    </div>
  )
}
