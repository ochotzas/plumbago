import { Avatar } from "@plumbago/ui/avatar"
import { Banner, BannerAction, BannerContent, BannerDescription, BannerIcon, BannerTitle } from "@plumbago/ui/banner"
import { Button } from "@plumbago/ui/button"
import { Checkbox } from "@plumbago/ui/checkbox"
import { Chip, ChipGroup } from "@plumbago/ui/chip"
import { CountBadge, CountBadgeAnchor } from "@plumbago/ui/count-badge"
import { DatePicker } from "@plumbago/ui/date-picker"
import { Empty, EmptyActions, EmptyDescription, EmptyIcon, EmptyTitle } from "@plumbago/ui/empty"
import { FieldLabel, FieldRoot } from "@plumbago/ui/field"
import { TextField } from "@plumbago/ui/input"
import { Island, ListRow, ListRowChevron, ListRowIcon, ListRowSubtitle, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { Progress } from "@plumbago/ui/progress"
import { SegmentedControl, SegmentedControlItem } from "@plumbago/ui/segmented-control"
import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger } from "@plumbago/ui/select"
import { ConfirmDialog } from "@plumbago/ui/sheet"
import { Slider, SliderLabel, SliderValue } from "@plumbago/ui/slider"
import { Stat, StatLabel, StatValue } from "@plumbago/ui/stat"
import { Stepper } from "@plumbago/ui/stepper"
import { Switch } from "@plumbago/ui/switch"
import { Tag, type TagVariant } from "@plumbago/ui/tag"
import { TimePicker } from "@plumbago/ui/time-picker"
import { toast } from "@plumbago/ui/toast"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@plumbago/ui/tooltip"
import { Bell, CakeSlice, ChefHat, CloudOff, Cookie, GlassWater, Printer, Salad, Soup, Star, UtensilsCrossed, Wine } from "lucide-react"
import { type ComponentProps, type ReactNode, useState } from "react"

type CardProps = {
  title: string
  note?: string
  flush?: boolean
  children: ReactNode
}

function Card({ title, note, flush = false, children }: CardProps) {
  return (
    <Island variant="list" className="mb-3 break-inside-avoid">
      <div className="flex flex-col gap-1 px-6 pt-6 pb-4">
        <h3 className="text-headline font-semibold">{title}</h3>
        {note && <p className="text-footnote text-ink-2">{note}</p>}
      </div>
      {flush ? <div className="px-2 pb-2 [&_[data-slot=list-row]]:rounded-md">{children}</div> : <div className="px-6 pb-6">{children}</div>}
    </Island>
  )
}

function LabelRow(props: ComponentProps<"label">) {
  const Element = "label"
  return <Element {...props} />
}

const iconProps = { strokeWidth: 1.75, "aria-hidden": true } as const

function Covers() {
  const [walkIns, setWalkIns] = useState<number | null>(6)
  const booked = 80
  const seated = booked + (walkIns ?? 0)
  return (
    <Card title="Tonight's covers" note="Two sittings, 18:00 and 20:30">
      <div className="flex flex-col gap-4">
        <Stat>
          <StatValue>{seated}</StatValue>
          <StatLabel>of 120 seats</StatLabel>
        </Stat>
        <Progress value={seated} max={120} aria-label="Seats taken" />
        <div className="flex items-center justify-between gap-3">
          <span className="font-medium">Walk-ins</span>
          <Stepper label="Walk-ins" value={walkIns} onValueChange={setWalkIns} min={0} max={40} />
        </div>
      </div>
    </Card>
  )
}

function Reserve() {
  const [time, setTime] = useState<string | null>("19:30")
  const [guests, setGuests] = useState<number | null>(2)
  return (
    <Card title="Reserve a table" note="We hold it for 15 minutes">
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          toast("Table booked")
        }}
      >
        <TextField label="Name" placeholder="Marta Rossi" autoComplete="off" />
        <FieldRoot>
          <FieldLabel id="home-date-label" nativeLabel={false} render={<div />}>
            Date
          </FieldLabel>
          <DatePicker aria-labelledby="home-date-label" placeholder="Choose a date" />
        </FieldRoot>
        <FieldRoot>
          <FieldLabel htmlFor="home-time">Time</FieldLabel>
          <TimePicker id="home-time" value={time} onValueChange={setTime} placeholder="Select a time" />
        </FieldRoot>
        <div className="flex items-center justify-between gap-3">
          <span className="font-medium">Guests</span>
          <Stepper label="Guests" value={guests} onValueChange={setGuests} min={1} max={12} />
        </div>
        <Button type="submit" variant="secondary" className="w-full">
          Book table
        </Button>
      </form>
    </Card>
  )
}

const sections = [
  { name: "Starters", count: 8, icon: Salad },
  { name: "Soups", count: 4, icon: Soup },
  { name: "Mains", count: 12, icon: UtensilsCrossed },
  { name: "Desserts", count: 6, icon: CakeSlice },
  { name: "Wine", count: 24, icon: Wine },
]

function MenuSections() {
  return (
    <Card title="Menu" note="Tap a section to edit its dishes" flush>
      {sections.map((section) => (
        <ListRow key={section.name} render={<button type="button" onClick={() => toast(`${section.name} opened`)} />}>
          <ListRowIcon>
            <section.icon {...iconProps} />
          </ListRowIcon>
          <ListRowText>
            <ListRowTitle>{section.name}</ListRowTitle>
          </ListRowText>
          <ListRowValue>{section.count}</ListRowValue>
          <ListRowChevron />
        </ListRow>
      ))}
    </Card>
  )
}

type Status = { label: string; variant: TagVariant }

const statuses: Status[] = [
  { label: "On shift", variant: "success" },
  { label: "On break", variant: "warning" },
  { label: "Off shift", variant: "neutral" },
]

const startingStaff = [
  { name: "Ana Lima", role: "Head chef", status: 0 },
  { name: "Jonas Weber", role: "Sommelier", status: 1 },
  { name: "Priya Nair", role: "Floor manager", status: 0 },
  { name: "Tomas Reyes", role: "Dishwasher", status: 2 },
]

function Staff() {
  const [staff, setStaff] = useState(startingStaff)
  const cycle = (name: string) =>
    setStaff((list) => list.map((person) => (person.name === name ? { ...person, status: (person.status + 1) % statuses.length } : person)))
  return (
    <Card title="Staff on shift" note="Tap a person to change their status" flush>
      {staff.map((person) => {
        const status = statuses[person.status] ?? statuses[0]
        return (
          <ListRow key={person.name} render={<button type="button" onClick={() => cycle(person.name)} />}>
            <Avatar name={person.name} tone="category" />
            <ListRowText>
              <ListRowTitle>{person.name}</ListRowTitle>
              <ListRowSubtitle>{person.role}</ListRowSubtitle>
            </ListRowText>
            {status && <Tag variant={status.variant}>{status.label}</Tag>}
          </ListRow>
        )
      })}
    </Card>
  )
}

const alerts = [
  { id: "orders", title: "New online order", note: "Ping the kitchen screen", on: true },
  { id: "bookings", title: "Booking changes", note: "Cancellations and edits", on: true },
  { id: "stock", title: "Low stock", note: "Below the par level", on: false },
]

function Notifications() {
  return (
    <Card title="Notifications" flush>
      {alerts.map((alert) => (
        <ListRow key={alert.id} render={<LabelRow />}>
          <ListRowText>
            <ListRowTitle>{alert.title}</ListRowTitle>
            <ListRowSubtitle>{alert.note}</ListRowSubtitle>
          </ListRowText>
          <Switch defaultChecked={alert.on} />
        </ListRow>
      ))}
    </Card>
  )
}

const dishes = [
  { name: "Mushroom risotto", diets: ["Vegetarian", "Gluten free"], price: "14" },
  { name: "Charred aubergine", diets: ["Vegan", "Gluten free"], price: "12" },
  { name: "Slow-roasted lamb", diets: ["Gluten free"], price: "22" },
  { name: "Lentil soup", diets: ["Vegan", "Vegetarian"], price: "8" },
  { name: "Burrata and peach", diets: ["Vegetarian"], price: "11" },
]

const dietFilters = ["All", "Vegan", "Vegetarian", "Gluten free"]

function DietaryFilter() {
  const [diet, setDiet] = useState(["All"])
  const active = diet[0] ?? "All"
  const shown = dishes.filter((dish) => active === "All" || dish.diets.includes(active))
  return (
    <Card title="Dietary needs" note="Filter the dinner menu" flush>
      <div className="px-4 pb-3">
        <ChipGroup value={diet} onValueChange={(next) => setDiet(next.length > 0 ? next : diet)} aria-label="Dietary needs">
          {dietFilters.map((filter) => (
            <Chip key={filter} value={filter}>
              {filter}
            </Chip>
          ))}
        </ChipGroup>
      </div>
      {shown.map((dish) => (
        <ListRow key={dish.name}>
          <ListRowText>
            <ListRowTitle>{dish.name}</ListRowTitle>
          </ListRowText>
          <ListRowValue>€{dish.price}</ListRowValue>
        </ListRow>
      ))}
    </Card>
  )
}

const startingOrder = [
  { id: "risotto", name: "Mushroom risotto", price: 14, quantity: 1 },
  { id: "lamb", name: "Slow-roasted lamb", price: 22, quantity: 2 },
  { id: "water", name: "Sparkling water", price: 4, quantity: 2 },
]

function Order() {
  const [order, setOrder] = useState(startingOrder)
  const total = order.reduce((sum, line) => sum + line.price * line.quantity, 0)
  const setQuantity = (id: string, quantity: number | null) =>
    setOrder((lines) => lines.map((line) => (line.id === id ? { ...line, quantity: quantity ?? 0 } : line)))
  return (
    <Card title="Order #24" note="Table 7, two guests" flush>
      {order.map((line) => (
        <ListRow key={line.id}>
          <ListRowText>
            <ListRowTitle>{line.name}</ListRowTitle>
            <ListRowSubtitle>€{line.price}</ListRowSubtitle>
          </ListRowText>
          <Stepper label={`${line.name} quantity`} value={line.quantity} onValueChange={(next) => setQuantity(line.id, next)} min={0} max={9} />
        </ListRow>
      ))}
      <ListRow>
        <ListRowText>
          <ListRowTitle>Total</ListRowTitle>
        </ListRowText>
        <span className="font-semibold tabular-nums">€{total}</span>
      </ListRow>
    </Card>
  )
}

function Spice() {
  return (
    <Card title="Spice level" note="Used for the harissa lamb">
      <Slider defaultValue={3} min={0} max={5} step={1}>
        <SliderLabel>Heat</SliderLabel>
        <SliderValue />
      </Slider>
    </Card>
  )
}

const startingPrep = [
  { id: "stock", title: "Start the lamb stock", due: "11:00", done: true },
  { id: "fish", title: "Receive the fish order", due: "10:30", done: true },
  { id: "dough", title: "Prove the bread dough", due: "12:00", done: false },
  { id: "menu", title: "Print the dinner menu", due: "16:00", done: false },
]

function Prep() {
  const [tasks, setTasks] = useState(startingPrep)
  const done = tasks.filter((task) => task.done).length
  const toggle = (id: string, checked: boolean) => setTasks((list) => list.map((task) => (task.id === id ? { ...task, done: checked } : task)))
  return (
    <Card title="Prep checklist" note={`${done} of ${tasks.length} done`} flush>
      {tasks.map((task) => (
        <ListRow key={task.id} done={task.done} render={<LabelRow />}>
          <Checkbox checked={task.done} onCheckedChange={(checked) => toggle(task.id, checked)} />
          <ListRowText>
            <ListRowTitle>{task.title}</ListRowTitle>
            <ListRowSubtitle>{task.due}</ListRowSubtitle>
          </ListRowText>
        </ListRow>
      ))}
    </Card>
  )
}

const areas = { main: "Main room", bar: "Bar", garden: "Garden" }

function TableSettings() {
  const [seating, setSeating] = useState("indoor")
  return (
    <Card title="Table 12" note={seating === "indoor" ? "Seats four by the window" : "Seats four, heaters on"}>
      <div className="flex flex-col gap-4">
        <SegmentedControl aria-label="Seating" value={seating} onValueChange={(value) => setSeating(String(value))} className="w-full">
          <SegmentedControlItem value="indoor">Indoor</SegmentedControlItem>
          <SegmentedControlItem value="terrace">Terrace</SegmentedControlItem>
        </SegmentedControl>
        <Select items={areas} defaultValue="main">
          <SelectLabel>Section</SelectLabel>
          <SelectTrigger />
          <SelectContent>
            {Object.entries(areas).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </Card>
  )
}

function Sync() {
  const [failed, setFailed] = useState(true)
  return (
    <Card title="Tablet sync" note={failed ? "Last synced 12 minutes ago" : "Up to date"}>
      <Banner tone={failed ? "danger" : "success"} open={failed} onExitComplete={() => toast("Synced")}>
        <BannerIcon>
          <CloudOff {...iconProps} />
        </BannerIcon>
        <BannerContent>
          <BannerTitle>Sync failed</BannerTitle>
          <BannerDescription>Orders are saved on this tablet.</BannerDescription>
        </BannerContent>
        <BannerAction onClick={() => setFailed(false)}>Try again</BannerAction>
      </Banner>
      {!failed && (
        <Button variant="secondary" className="w-full" onClick={() => setFailed(true)}>
          Simulate an outage
        </Button>
      )}
    </Card>
  )
}

function FrontDesk() {
  const [unread, setUnread] = useState(3)
  return (
    <Card title="Front desk" note="Quick actions for the host stand">
      <TooltipProvider>
        <div className="flex items-center gap-3">
          <Tooltip>
            <TooltipTrigger render={<Button size="icon" variant="secondary" aria-label="Print the menu" />}>
              <Printer {...iconProps} />
            </TooltipTrigger>
            <TooltipContent>Print the menu</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger render={<Button size="icon" variant="secondary" aria-label="Call the kitchen" />}>
              <ChefHat {...iconProps} />
            </TooltipTrigger>
            <TooltipContent>Call the kitchen</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger render={<Button size="icon" variant="secondary" aria-label="Pour water" onClick={() => toast("Water to table 7")} />}>
              <GlassWater {...iconProps} />
            </TooltipTrigger>
            <TooltipContent>Water to table 7</TooltipContent>
          </Tooltip>
          <CountBadgeAnchor className="ml-auto">
            <Button size="icon" variant="secondary" aria-label="Clear notifications" onClick={() => setUnread(0)}>
              <Bell {...iconProps} />
            </Button>
            {unread > 0 && <CountBadge count={unread} label={`${unread} unread`} />}
          </CountBadgeAnchor>
        </div>
      </TooltipProvider>
    </Card>
  )
}

function Specials() {
  const [added, setAdded] = useState(false)
  return (
    <Card title="Today's specials">
      {added ? (
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <ListRowIcon>
              <Cookie {...iconProps} />
            </ListRowIcon>
            <div className="min-w-0 flex-1">
              <p className="font-medium">Plum tart</p>
              <p className="text-footnote text-ink-2">Served with crème fraîche</p>
            </div>
            <Tag variant="success">Live</Tag>
          </div>
          <Button variant="secondary" onClick={() => setAdded(false)}>
            Remove special
          </Button>
        </div>
      ) : (
        <Empty>
          <EmptyIcon>
            <Star {...iconProps} />
          </EmptyIcon>
          <EmptyTitle>No specials yet</EmptyTitle>
          <EmptyDescription>Guests see specials at the top of the menu.</EmptyDescription>
          <EmptyActions>
            <Button variant="secondary" onClick={() => setAdded(true)}>
              Add special
            </Button>
          </EmptyActions>
        </Empty>
      )}
    </Card>
  )
}

function DangerZone() {
  const [closed, setClosed] = useState(false)
  return (
    <Card title="Close the kitchen" note="Stops new orders for tonight">
      {closed ? (
        <Button variant="secondary" className="w-full" onClick={() => setClosed(false)}>
          Reopen kitchen
        </Button>
      ) : (
        <ConfirmDialog
          trigger={
            <Button variant="destructive" className="w-full">
              Close kitchen
            </Button>
          }
          title="Close the kitchen?"
          description="Guests can't order until you reopen it. Orders already sent are still cooked."
          confirmLabel="Close kitchen"
          onConfirm={() => setClosed(true)}
        />
      )}
    </Card>
  )
}

export function HomeCards() {
  return (
    <div className="columns-1 gap-3 md:columns-2 xl:columns-3 min-[2200px]:columns-4">
      <Covers />
      <Reserve />
      <Order />
      <Staff />
      <MenuSections />
      <Spice />
      <DietaryFilter />
      <Prep />
      <TableSettings />
      <Notifications />
      <Sync />
      <FrontDesk />
      <Specials />
      <DangerZone />
    </div>
  )
}
