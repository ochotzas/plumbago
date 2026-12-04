import { BlurSwap } from "@plumbago/lib/blur-swap"
import { Avatar } from "@plumbago/ui/avatar"
import { Button } from "@plumbago/ui/button"
import { Chip, ChipGroup } from "@plumbago/ui/chip"
import { TextField } from "@plumbago/ui/input"
import { Island, IslandLabel, ListRow, ListRowSubtitle, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { Link } from "@plumbago/ui/link"
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@plumbago/ui/menu"
import { Progress } from "@plumbago/ui/progress"
import { SegmentedControl, SegmentedControlItem } from "@plumbago/ui/segmented-control"
import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger } from "@plumbago/ui/select"
import { Stat, StatLabel, StatValue } from "@plumbago/ui/stat"
import { Switch } from "@plumbago/ui/switch"
import { Tag, type TagVariant } from "@plumbago/ui/tag"
import { ArrowDownUp, Download, Ellipsis, ListFilter, Printer } from "lucide-react"
import { type CSSProperties, type RefObject, useEffect, useMemo, useRef, useState } from "react"
import { colorTokens, type Preset, shapeTokens, type ThemeMode } from "../../../../packages/cli/src/presets.ts"

const statusTokens: Record<ThemeMode, Record<string, string>> = {
  light: {
    success: "#27713d",
    "success-tint": "#d5ecd9",
    warning: "#875300",
    "warning-tint": "#f4e1cc",
    danger: "#ab413a",
    "danger-tint": "#fbdcd8",
  },
  dark: {
    success: "#94cf9f",
    "success-tint": "#1c3121",
    warning: "#e3b47d",
    "warning-tint": "#382814",
    danger: "#f2897e",
    "danger-tint": "#3d2320",
  },
}

export function previewVariables(preset: Preset, mode: ThemeMode) {
  const tokens = { ...colorTokens(preset, mode), ...shapeTokens(preset), ...statusTokens[mode] }
  const variables: Record<string, string> = Object.fromEntries(Object.entries(tokens).map(([name, value]) => [`--pb-${name}`, value]))
  variables["--pb-fill-secondary"] = "var(--pb-surface)"
  variables["--pb-fill-field"] = "var(--pb-surface)"
  variables["--pb-scrim"] = mode === "light" ? "rgba(15, 15, 17, 0.36)" : "rgba(0, 0, 0, 0.55)"
  return variables
}

function usePortalVariables(frameRef: RefObject<HTMLElement | null>, variables: Record<string, string>) {
  const styled = useRef(new Set<HTMLElement>())
  const engaged = useRef(false)
  const latest = useRef(variables)
  latest.current = variables

  useEffect(() => {
    const paint = (node: HTMLElement) => {
      for (const [name, value] of Object.entries(latest.current)) node.style.setProperty(name, value)
      node.style.setProperty("font-family", "var(--pb-font)")
      styled.current.add(node)
    }
    const inside = (target: EventTarget | null) => {
      if (!(target instanceof Node)) return false
      if (frameRef.current?.contains(target)) return true
      return [...styled.current].some((node) => node.contains(target))
    }
    const onEngage = (event: Event) => {
      engaged.current = inside(event.target)
    }
    const observer = new MutationObserver((records) => {
      if (!engaged.current) return
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node instanceof HTMLElement && node.parentElement === document.body && node.id !== "root" && !node.contains(frameRef.current)) paint(node)
        }
      }
    })
    observer.observe(document.body, { childList: true })
    document.addEventListener("pointerdown", onEngage, true)
    document.addEventListener("focusin", onEngage, true)
    const nodes = styled.current
    return () => {
      observer.disconnect()
      document.removeEventListener("pointerdown", onEngage, true)
      document.removeEventListener("focusin", onEngage, true)
      for (const node of nodes) for (const name of Object.keys(latest.current)) node.style.removeProperty(name)
      nodes.clear()
    }
  }, [frameRef])

  useEffect(() => {
    for (const node of styled.current) {
      if (!node.isConnected) styled.current.delete(node)
      else for (const [name, value] of Object.entries(variables)) node.style.setProperty(name, value)
    }
  }, [variables])
}

type Booking = { name: string; time: string; party: number; table: string; status: string; tag: TagVariant }

const bookings: Booking[] = [
  { name: "Marta Rossi", time: "19:00", party: 4, table: "Table 12", status: "Seated", tag: "success" },
  { name: "Jonas Weber", time: "19:30", party: 2, table: "Terrace 3", status: "Arriving", tag: "info" },
  { name: "Ana Lima", time: "20:00", party: 6, table: "Table 7", status: "Birthday", tag: "lilac" },
  { name: "Tom Okafor", time: "20:30", party: 3, table: "Bar 2", status: "Waiting", tag: "warning" },
  { name: "Ines Duarte", time: "21:00", party: 2, table: "Table 4", status: "Confirmed", tag: "neutral" },
]

const slots = ["All", "19:00", "20:00", "21:00"]

const tables = {
  "table-12": "Table 12 · window",
  "table-7": "Table 7 · round",
  "terrace-3": "Terrace 3",
  "bar-2": "Bar 2",
}

const rowMotion =
  "transition-[opacity,filter,translate,scale,background-color] duration-spring ease-spring starting:translate-y-1.5 starting:scale-98 starting:opacity-0 starting:blur-[8px] motion-reduce:starting:translate-y-0 motion-reduce:starting:scale-100 motion-reduce:starting:blur-none"

function inSlot(booking: Booking, slot: string) {
  if (slot === "All") return true
  const hour = Number(slot.slice(0, 2))
  return Number(booking.time.slice(0, 2)) === hour || (hour === 19 && booking.time === "19:30") || (hour === 20 && booking.time === "20:30")
}

export function CreatePreview({ preset, mode, frameRef }: { preset: Preset; mode: ThemeMode; frameRef: RefObject<HTMLDivElement | null> }) {
  const variables = useMemo(() => previewVariables(preset, mode), [preset, mode])
  usePortalVariables(frameRef, variables)
  const [slot, setSlot] = useState(["All"])
  const [confirmation, setConfirmation] = useState(true)
  const [area, setArea] = useState("inside")
  const shown = bookings.filter((booking) => inSlot(booking, slot[0] ?? "All"))

  return (
    <div
      ref={frameRef}
      data-create-preview=""
      style={{ ...(variables as CSSProperties), fontFamily: "var(--pb-font)" }}
      className="@container min-h-0 flex-1 overflow-y-auto bg-bg text-ink"
    >
      <div className="flex flex-col gap-6 p-5 @2xl:p-8">
        <header className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 flex-col gap-1">
            <span className="text-footnote text-ink-2">Casa Verde · Friday 6 December</span>
            <h2 className="text-title1 font-bold text-balance">Tonight</h2>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Button variant="secondary" size="icon-sm" aria-label="Print list">
              <Printer strokeWidth={1.75} aria-hidden="true" />
            </Button>
            <Avatar name="Marta Rossi" />
          </div>
        </header>
        <div className="grid items-start gap-6 @2xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div className="flex min-w-0 flex-col gap-6">
            <Island>
              <Stat>
                <StatValue>86</StatValue>
                <StatLabel>covers of 120 seats</StatLabel>
                <Progress value={86} max={120} aria-label="Covers tonight" />
              </Stat>
              <p className="mt-3 text-footnote text-ink-2">34 seats free, most of them after 21:00.</p>
            </Island>
            <div className="flex min-w-0 flex-col gap-3">
              <ChipGroup scroll value={slot} onValueChange={(next) => setSlot(next.length > 0 ? next : slot)} aria-label="Seating time">
                {slots.map((item) => (
                  <Chip key={item} value={item}>
                    {item}
                  </Chip>
                ))}
              </ChipGroup>
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <IslandLabel className="mb-0">Bookings</IslandLabel>
                  <Menu>
                    <MenuTrigger render={<Button size="icon-sm" variant="secondary" aria-label="Booking actions" />}>
                      <Ellipsis strokeWidth={1.75} aria-hidden="true" />
                    </MenuTrigger>
                    <MenuContent align="end">
                      <MenuItem icon={<ArrowDownUp strokeWidth={1.75} aria-hidden="true" />} value="Time">
                        Sort by
                      </MenuItem>
                      <MenuItem icon={<ListFilter strokeWidth={1.75} aria-hidden="true" />}>Filter</MenuItem>
                      <MenuSeparator />
                      <MenuItem icon={<Download strokeWidth={1.75} aria-hidden="true" />}>Export list</MenuItem>
                    </MenuContent>
                  </Menu>
                </div>
                <Island variant="list" key={slot[0]}>
                  {shown.map((booking, index) => (
                    <ListRow key={booking.name} style={{ transitionDelay: `${index * 30}ms` }} className={rowMotion}>
                      <Avatar name={booking.name} />
                      <ListRowText>
                        <ListRowTitle>{booking.name}</ListRowTitle>
                        <ListRowSubtitle>
                          {booking.time} · {booking.party} guests · {booking.table}
                        </ListRowSubtitle>
                      </ListRowText>
                      <ListRowValue>
                        <Tag variant={booking.tag}>{booking.status}</Tag>
                      </ListRowValue>
                    </ListRow>
                  ))}
                </Island>
              </div>
            </div>
          </div>
          <div className="flex min-w-0 flex-col gap-2">
            <IslandLabel className="mb-0">New booking</IslandLabel>
            <Island className="flex flex-col gap-5">
              <TextField label="Guest name" defaultValue="Elena Costa" />
              <Select items={tables} defaultValue="table-12">
                <SelectLabel>Table</SelectLabel>
                <SelectTrigger />
                <SelectContent>
                  {Object.entries(tables).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex flex-col gap-2">
                <span className="ml-1 text-footnote font-medium text-ink-2">Area</span>
                <SegmentedControl aria-label="Area" value={area} onValueChange={(value) => setArea(String(value))} className="w-full">
                  <SegmentedControlItem value="inside">Inside</SegmentedControlItem>
                  <SegmentedControlItem value="terrace">Terrace</SegmentedControlItem>
                </SegmentedControl>
              </div>
              <label htmlFor="confirmation" className="flex items-center justify-between gap-4 font-medium">
                <span className="min-w-0">
                  Text a confirmation
                  <BlurSwap text={confirmation ? "Sent when you save" : "Off for this booking"} className="text-footnote font-medium text-ink-2" />
                </span>
                <Switch id="confirmation" checked={confirmation} onCheckedChange={setConfirmation} />
              </label>
              <Link render={<button type="button" />} className="w-fit">
                Check allergen notes
              </Link>
              <div className="flex gap-2">
                <Button variant="secondary" className="flex-1">
                  Cancel
                </Button>
                <Button className="flex-1">Save booking</Button>
              </div>
            </Island>
          </div>
        </div>
      </div>
    </div>
  )
}
