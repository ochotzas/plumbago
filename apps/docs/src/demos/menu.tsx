import { Button } from "@plumbago/ui/button"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuTrigger,
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "@plumbago/ui/menu"
import { type ReactNode, useState } from "react"
import { Stage, Stages } from "../site/stage.tsx"

export const order = 90

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="fill-none stroke-current" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  )
}

const icons = {
  more: (
    <Icon>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </Icon>
  ),
  edit: (
    <Icon>
      <path d="M4 20h4L19 9l-4-4L4 16z" />
      <path d="M13.5 6.5l4 4" />
    </Icon>
  ),
  copy: (
    <Icon>
      <rect x="8" y="8" width="12" height="12" rx="2.5" />
      <path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" />
    </Icon>
  ),
  calendar: (
    <Icon>
      <rect x="4" y="5.5" width="16" height="14.5" rx="2.5" />
      <path d="M8 3.5v4M16 3.5v4M4 10h16" />
    </Icon>
  ),
  trash: (
    <Icon>
      <path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13" />
    </Icon>
  ),
  clock: (
    <Icon>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </Icon>
  ),
  az: (
    <Icon>
      <path d="M4 18l4-12 4 12M5.5 14h5M14 7h6l-6 10h6" />
    </Icon>
  ),
  euro: (
    <Icon>
      <path d="M17.5 6.5A7 7 0 1 0 17.5 17.5M4.5 10.5h9M4.5 13.5h9" />
    </Icon>
  ),
  flame: (
    <Icon>
      <path d="M12 21c3.6 0 6-2.5 6-6 0-4-3-6-4-10-2 2-3 3.5-3 6-1-1-1.6-2-1.8-3C7.5 9.5 6 11.8 6 15c0 3.5 2.4 6 6 6z" />
    </Icon>
  ),
  layers: (
    <Icon>
      <path d="M12 4l8.5 4.5L12 13 3.5 8.5z" />
      <path d="M3.5 12.5L12 17l8.5-4.5" />
    </Icon>
  ),
  eye: (
    <Icon>
      <path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="2.75" />
    </Icon>
  ),
  sliders: (
    <Icon>
      <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
      <circle cx="15" cy="7" r="2" />
      <circle cx="9" cy="17" r="2" />
    </Icon>
  ),
}

const sorts = [
  { value: "newest", label: "Newest", icon: icons.clock },
  { value: "name", label: "Name", subtitle: "A to Z", icon: icons.az },
  { value: "price", label: "Price", subtitle: "Low to high", icon: icons.euro },
  { value: "popular", label: "Popularity", subtitle: "Most ordered this week", icon: icons.flame },
]

const groupings = { none: "None", course: "Course", diet: "Diet" }

type Grouping = keyof typeof groupings

const dishes = [
  { name: "Wild mushroom risotto", course: "Mains", diet: "Vegetarian", price: 16.5, orders: 41, added: 3, soldOut: false },
  { name: "Grilled sea bream", course: "Mains", diet: "Pescatarian", price: 22, orders: 28, added: 1, soldOut: true },
  { name: "Burrata, peach, basil", course: "Starters", diet: "Vegetarian", price: 12, orders: 55, added: 2, soldOut: false },
  { name: "Ham croquetas", course: "Starters", diet: "Meat", price: 9, orders: 37, added: 5, soldOut: false },
  { name: "Lemon tart", course: "Desserts", diet: "Vegetarian", price: 8, orders: 19, added: 4, soldOut: true },
]

type Dish = (typeof dishes)[number]

function groupDishes(list: Dish[], key: "course" | "diet") {
  const labels = [...new Set(list.map((dish) => dish[key]))]
  return labels.map((label) => ({ label, items: list.filter((dish) => dish[key] === label) }))
}

const initialTasks = [
  { id: 1, title: "Restock olive oil", due: "Fri", place: "Kitchen", pinned: false },
  { id: 2, title: "Call the fish supplier", due: "Thu", place: "Office", pinned: false },
  { id: 3, title: "Deep clean the fryer", due: "Sat", place: "Kitchen", pinned: false },
]

type Task = (typeof initialTasks)[number]

function TaskRow({ task, onChange, onDuplicate, onDelete }: { task: Task; onChange: (task: Task) => void; onDuplicate: () => void; onDelete: () => void }) {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex items-center gap-3 rounded-md bg-fill-field py-2 pr-2 pl-4">
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate font-medium">{task.title}</span>
          <span className="text-footnote font-medium text-ink-2">
            {task.pinned ? "Pinned · " : ""}Due {task.due} · {task.place}
          </span>
        </span>
        <Menu>
          <MenuTrigger render={<Button size="icon-sm" variant="secondary" aria-label={`More actions for ${task.title}`} />}>{icons.more}</MenuTrigger>
          <MenuContent align="end">
            <MenuItem icon={icons.edit}>Edit</MenuItem>
            <MenuItem icon={icons.copy} onClick={onDuplicate}>
              Duplicate
            </MenuItem>
            <MenuItem icon={icons.calendar} value={task.due} onClick={() => onChange({ ...task, due: task.due === "Mon" ? "Fri" : "Mon" })}>
              Due date
            </MenuItem>
            <MenuSeparator />
            <MenuItem icon={icons.trash} destructive onClick={onDelete}>
              Delete task
            </MenuItem>
          </MenuContent>
        </Menu>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <MenuCheckboxItem checked={task.pinned} onCheckedChange={(pinned) => onChange({ ...task, pinned })}>
          Pin to top
        </MenuCheckboxItem>
        <MenuItem onClick={onDuplicate}>Duplicate</MenuItem>
        <MenuSeparator />
        <MenuItem destructive onClick={onDelete}>
          Delete task
        </MenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

function TaskList() {
  const [tasks, setTasks] = useState(initialTasks)
  const [nextId, setNextId] = useState(4)
  const ordered = [...tasks].sort((a, b) => Number(b.pinned) - Number(a.pinned))
  const replace = (task: Task) => setTasks((list) => list.map((item) => (item.id === task.id ? task : item)))
  const duplicate = (task: Task) => {
    setTasks((list) => [...list, { ...task, id: nextId, title: `${task.title} (copy)`, pinned: false }])
    setNextId((id) => id + 1)
  }
  const remove = (task: Task) => setTasks((list) => list.filter((item) => item.id !== task.id))

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between px-1">
        <h3 className="m-0 text-headline font-semibold">This week</h3>
        <span className="text-footnote font-medium text-ink-2 tabular-nums">{tasks.length} open</span>
      </div>
      {ordered.map((task) => (
        <TaskRow key={task.id} task={task} onChange={replace} onDuplicate={() => duplicate(task)} onDelete={() => remove(task)} />
      ))}
      {tasks.length === 0 && <p className="m-0 px-1 text-footnote font-medium text-ink-2">Nothing left this week.</p>}
      <p className="m-0 mt-1 px-1 text-footnote font-medium text-ink-2">Use the more button, or right-click a task.</p>
    </div>
  )
}

export default function MenuDemo() {
  const [sort, setSort] = useState("newest")
  const [grouping, setGrouping] = useState<Grouping>("none")
  const [showSoldOut, setShowSoldOut] = useState(true)

  const visible = dishes
    .filter((dish) => showSoldOut || !dish.soldOut)
    .sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name)
      if (sort === "price") return a.price - b.price
      if (sort === "popular") return b.orders - a.orders
      return a.added - b.added
    })
  const groups = grouping === "none" ? [{ label: "", items: visible }] : groupDishes(visible, grouping)

  return (
    <Stages>
      <Stage label="On the page">
        <TaskList />
      </Stage>
      <Stage label="Inside an island" tone="surface">
        <div className="flex items-center justify-between gap-3">
          <h3 className="m-0 text-headline font-semibold">Dishes</h3>
          <Menu>
            <MenuTrigger render={<Button size="sm" variant="secondary" />}>
              {icons.sliders}
              View
            </MenuTrigger>
            <MenuContent align="end" className="w-66">
              <MenuGroup>
                <MenuGroupLabel>Sort by</MenuGroupLabel>
                <MenuRadioGroup value={sort} onValueChange={setSort}>
                  {sorts.map((option) => (
                    <MenuRadioItem key={option.value} value={option.value} icon={option.icon} subtitle={option.subtitle}>
                      {option.label}
                    </MenuRadioItem>
                  ))}
                </MenuRadioGroup>
              </MenuGroup>
              <MenuSeparator />
              <MenuSub>
                <MenuSubTrigger icon={icons.layers} value={groupings[grouping]}>
                  Group by
                </MenuSubTrigger>
                <MenuSubContent className="w-55">
                  <MenuRadioGroup value={grouping} onValueChange={setGrouping}>
                    {Object.entries(groupings).map(([value, label]) => (
                      <MenuRadioItem key={value} value={value}>
                        {label}
                      </MenuRadioItem>
                    ))}
                  </MenuRadioGroup>
                </MenuSubContent>
              </MenuSub>
              <MenuCheckboxItem icon={icons.eye} checked={showSoldOut} onCheckedChange={setShowSoldOut}>
                Show sold out
              </MenuCheckboxItem>
            </MenuContent>
          </Menu>
        </div>
        <div className="flex flex-col">
          {groups.map((group) => (
            <div key={group.label} className="flex flex-col">
              {group.label && <p className="m-0 px-1 pt-3 pb-1 text-caption font-semibold text-ink-2">{group.label}</p>}
              {group.items.map((dish) => (
                <div key={dish.name} className="flex h-11 items-center gap-3 px-1 [&+&]:shadow-[inset_0_1px_0_var(--pb-line)]">
                  <span className={dish.soldOut ? "flex-1 truncate font-medium text-ink-3" : "flex-1 truncate font-medium"}>{dish.name}</span>
                  {dish.soldOut && <span className="rounded-full bg-track px-2 text-caption font-semibold">Sold out</span>}
                  <span className="text-footnote font-medium text-ink-2 tabular-nums">€{dish.price.toFixed(2)}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Stage>
    </Stages>
  )
}
