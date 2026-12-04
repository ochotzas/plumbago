import { createVelocityTracker, springEasing } from "@plumbago/lib/spring"
import { Button } from "@plumbago/ui/button"
import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@plumbago/ui/menu"
import { Stat, StatLabel, StatValue } from "@plumbago/ui/stat"
import { Stepper } from "@plumbago/ui/stepper"
import { SwipeRow } from "@plumbago/ui/swipe-row"
import { TabBarContent, TabBarItem, TabBarList, TabBarPanel, TabBarRoot } from "@plumbago/ui/tab-bar"
import { Tag } from "@plumbago/ui/tag"
import { toast } from "@plumbago/ui/toast"
import { ArrowDownUp, ClipboardList, Clock, Ellipsis, EyeOff, LayoutGrid, Soup } from "lucide-react"
import { type CSSProperties, type PointerEvent, useEffect, useRef, useState } from "react"

export type PhoneAccent = { light: string; dark: string; tintLight: string; tintDark: string }

export type PhoneProps = {
  sheetOpen: boolean
  onSheetOpenChange: (open: boolean) => void
  guests: number | null
  onGuestsChange: (guests: number | null) => void
  menuOpen: boolean
  onMenuOpenChange: (open: boolean) => void
  nudge: number
  accent: PhoneAccent | null
}

const startingOrders = [
  { dish: "Burrata with figs", detail: "Table 4 · 2 plates", price: "€28" },
  { dish: "Tagliatelle ragù", detail: "Table 7 · 1 plate", price: "€17" },
  { dish: "Tiramisu", detail: "Table 2 · 3 plates", price: "€24" },
  { dish: "Risotto ai funghi", detail: "Table 9 · 2 plates", price: "€32" },
  { dish: "Espresso", detail: "Table 4 · 4 cups", price: "€8" },
]

const dishes = [
  { dish: "Grilled sea bass", detail: "Lemon, capers", price: "€26" },
  { dish: "Gnocchi al forno", detail: "Sage butter", price: "€16" },
  { dish: "Panna cotta", detail: "Wild berries", price: "€9" },
]

const tables = [
  ["Table 2", "Rossi, 3 guests"],
  ["Table 4", "Costa, seated 19:40"],
  ["Table 7", "Ferrari, 2 guests"],
]

const dismissDistance = 80
const flingSpeed = 700

function accentStyle(accent: PhoneAccent | null): CSSProperties | undefined {
  if (!accent) return undefined
  return {
    "--phone-accent-light": accent.light,
    "--phone-accent-dark": accent.dark,
    "--phone-tint-light": accent.tintLight,
    "--phone-tint-dark": accent.tintDark,
  } as CSSProperties
}

const accentClasses =
  "[--pb-accent:var(--phone-accent-light)] [--pb-accent-tint:var(--phone-tint-light)] dark:[--pb-accent:var(--phone-accent-dark)] dark:[--pb-accent-tint:var(--phone-tint-dark)]"

function SheetPanel({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const panelRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ startY: number; tracker: ReturnType<typeof createVelocityTracker>; offset: number } | null>(null)

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || (event.target as HTMLElement).closest("button")) return
    const tracker = createVelocityTracker()
    tracker.add(event.clientY)
    drag.current = { startY: event.clientY, tracker, offset: 0 }
    event.currentTarget.setPointerCapture(event.pointerId)
    event.currentTarget.style.transitionDuration = "0s"
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current
    if (!current) return
    current.tracker.add(event.clientY)
    const raw = event.clientY - current.startY
    current.offset = raw < 0 ? raw * 0.2 : raw
    event.currentTarget.style.translate = `0 ${current.offset}px`
  }

  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current
    if (!current) return
    drag.current = null
    const panel = event.currentTarget
    panel.style.transitionDuration = ""
    panel.style.translate = ""
    if (current.offset > dismissDistance || current.tracker.velocity() > flingSpeed) onOpenChange(false)
  }

  return (
    <>
      <div
        aria-hidden="true"
        onClick={() => onOpenChange(false)}
        className={`absolute inset-0 z-20 bg-scrim transition-opacity duration-base ease-out ${open ? "" : "pointer-events-none opacity-0"}`}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-label="Add a dish to table 4"
        inert={!open}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        className={`absolute inset-x-0 bottom-0 z-30 flex cursor-grab touch-none flex-col gap-3 rounded-t-xl bg-bg px-3 pt-2.5 pb-4 shadow-float transition-[translate,opacity] duration-spring ease-spring select-none active:cursor-grabbing ${
          open ? "translate-y-0" : "translate-y-[105%] motion-reduce:translate-y-0 motion-reduce:opacity-0"
        }`}
      >
        <div aria-hidden="true" className="mx-auto h-1 w-9 rounded-full bg-line" />
        <div className="flex flex-col gap-0.5 px-1">
          <h3 className="text-headline font-bold">Add to table 4</h3>
          <p className="text-footnote text-ink-2">Pick what the Costa party ordered.</p>
        </div>
        <Island variant="list">
          {dishes.map((item) => (
            <ListRow key={item.dish}>
              <ListRowText>
                <ListRowTitle>{item.dish}</ListRowTitle>
                <ListRowSubtitle>{item.detail}</ListRowSubtitle>
              </ListRowText>
              <ListRowValue>{item.price}</ListRowValue>
            </ListRow>
          ))}
        </Island>
        <Button
          size="lg"
          onClick={() => {
            onOpenChange(false)
            toast({ title: "Added to table 4" })
          }}
        >
          Add 3 dishes
        </Button>
      </div>
    </>
  )
}

function OrdersScreen({
  guests,
  onGuestsChange,
  menuOpen,
  onMenuOpenChange,
  onAdd,
  rowsRef,
}: Pick<PhoneProps, "guests" | "onGuestsChange" | "menuOpen" | "onMenuOpenChange"> & {
  onAdd: () => void
  rowsRef: React.RefObject<HTMLDivElement | null>
}) {
  const [orders, setOrders] = useState(startingOrders)

  useEffect(() => {
    if (orders.length > 0) return
    const timer = window.setTimeout(() => setOrders(startingOrders), 1200)
    return () => window.clearTimeout(timer)
  }, [orders.length])

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden px-3 pt-3">
      <div className="flex items-start justify-between gap-3 px-1">
        <div className="flex flex-col">
          <h2 className="text-title2 font-bold">Tonight</h2>
          <p className="text-footnote text-ink-2">Osteria Verde · Friday</p>
        </div>
        <Menu open={menuOpen} onOpenChange={onMenuOpenChange} modal={false}>
          <MenuTrigger render={<Button size="icon" variant="secondary" aria-label="Order options" />}>
            <Ellipsis strokeWidth={1.75} aria-hidden="true" />
          </MenuTrigger>
          <MenuContent align="end" finalFocus={false}>
            <MenuItem icon={<ArrowDownUp strokeWidth={1.75} aria-hidden="true" />}>Sort by table</MenuItem>
            <MenuItem icon={<Clock strokeWidth={1.75} aria-hidden="true" />}>Sort by time</MenuItem>
            <MenuItem icon={<EyeOff strokeWidth={1.75} aria-hidden="true" />}>Hide served</MenuItem>
          </MenuContent>
        </Menu>
      </div>
      <Island className="flex items-center justify-between gap-3 p-4">
        <Stat>
          <StatValue className="text-accent transition-colors duration-base">{guests ?? 0}</StatValue>
          <StatLabel>guests</StatLabel>
        </Stat>
        <Stepper label="Guests" value={guests} onValueChange={onGuestsChange} min={0} max={20} />
      </Island>
      <div ref={rowsRef} className="min-h-0">
        <Island variant="list">
          {orders.map((order, index) => (
            <SwipeRow
              key={order.dish}
              className={index > 1 ? "max-lg:hidden" : undefined}
              onDelete={() => setOrders((current) => current.filter((item) => item.dish !== order.dish))}
            >
              <ListRowText>
                <ListRowTitle>{order.dish}</ListRowTitle>
                <ListRowSubtitle>{order.detail}</ListRowSubtitle>
              </ListRowText>
              <ListRowValue>{order.price}</ListRowValue>
            </SwipeRow>
          ))}
        </Island>
      </div>
      <div className="flex items-center justify-between gap-3 px-1">
        <Tag variant="info">2 new orders</Tag>
        <Button size="md" onClick={onAdd}>
          Add dish
        </Button>
      </div>
    </div>
  )
}

function SimpleScreen({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <div className="flex flex-col gap-3 px-3 pt-3">
      <h2 className="px-1 text-title2 font-bold">{title}</h2>
      <Island variant="list">
        {rows.map(([name, detail]) => (
          <ListRow key={name}>
            <ListRowText>
              <ListRowTitle>{name}</ListRowTitle>
              <ListRowSubtitle>{detail}</ListRowSubtitle>
            </ListRowText>
          </ListRow>
        ))}
      </Island>
    </div>
  )
}

function useSwipeNudge(nudge: number, rowsRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const row = rowsRef.current?.querySelector<HTMLElement>("[data-slot=swipe-row]")
    const front = row?.querySelector<HTMLElement>("[data-slot=swipe-row-front]")
    if (nudge === 0 || !row || !front || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const easing = springEasing(row)
    let slide: Animation | null = null
    let timer = 0
    const finish = () => {
      slide?.cancel()
      row.removeAttribute("data-shifted")
    }
    const cancelOnTouch = () => {
      window.clearTimeout(timer)
      finish()
    }
    row.addEventListener("pointerdown", cancelOnTouch, { once: true })
    row.setAttribute("data-shifted", "")
    slide = front.animate([{ translate: "0 0" }, { translate: "-90px 0" }], { duration: 450, easing, fill: "forwards" })
    timer = window.setTimeout(() => {
      slide = front.animate([{ translate: "-90px 0" }, { translate: "0 0" }], { duration: 450, easing, fill: "forwards" })
      timer = window.setTimeout(finish, 480)
    }, 1300)
    return () => {
      row.removeEventListener("pointerdown", cancelOnTouch)
      window.clearTimeout(timer)
      finish()
    }
  }, [nudge, rowsRef])
}

export function Phone({ sheetOpen, onSheetOpenChange, guests, onGuestsChange, menuOpen, onMenuOpenChange, nudge, accent }: PhoneProps) {
  const rowsRef = useRef<HTMLDivElement>(null)
  useSwipeNudge(nudge, rowsRef)

  return (
    <section
      aria-label="A sample restaurant app. You can touch it."
      style={accentStyle(accent)}
      className={`relative h-[400px] w-[min(100%,300px)] shrink-0 rounded-[44px] bg-surface p-2.5 shadow-float ring-1 ring-line lg:h-[min(680px,calc(100dvh-120px))] lg:w-[340px] ${accent ? accentClasses : ""}`}
    >
      <div className="relative isolate h-full overflow-hidden rounded-[34px] bg-bg">
        <TabBarRoot defaultValue="orders" className="h-full">
          <TabBarContent>
            <TabBarPanel value="orders">
              <OrdersScreen
                guests={guests}
                onGuestsChange={onGuestsChange}
                menuOpen={menuOpen}
                onMenuOpenChange={onMenuOpenChange}
                onAdd={() => onSheetOpenChange(true)}
                rowsRef={rowsRef}
              />
            </TabBarPanel>
            <TabBarPanel value="tables">
              <SimpleScreen title="Tables" rows={tables} />
            </TabBarPanel>
            <TabBarPanel value="dishes">
              <SimpleScreen title="Dishes" rows={dishes.map((item) => [item.dish, `${item.detail} · ${item.price}`])} />
            </TabBarPanel>
          </TabBarContent>
          <TabBarList aria-label="Sections" className="pb-3 max-lg:hidden">
            <TabBarItem value="orders" icon={<ClipboardList strokeWidth={1.75} />}>
              Orders
            </TabBarItem>
            <TabBarItem value="tables" icon={<LayoutGrid strokeWidth={1.75} />}>
              Tables
            </TabBarItem>
            <TabBarItem value="dishes" icon={<Soup strokeWidth={1.75} />}>
              Dishes
            </TabBarItem>
          </TabBarList>
        </TabBarRoot>
        <SheetPanel open={sheetOpen} onOpenChange={onSheetOpenChange} />
      </div>
    </section>
  )
}
