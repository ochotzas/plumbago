import { useState } from "react"
import { Select, SelectContent, SelectGroup, SelectGroupLabel, SelectItem, SelectLabel, SelectSeparator, SelectTrigger } from "@plumbago/ui/select"
import { Stage, Stages } from "../site/stage.tsx"

export const order = 80

const repeats = {
  never: "Never",
  daily: "Every day",
  weekdays: "Weekdays",
  weekly: "Every week",
  monthly: "Every month",
}

const courses = [
  { label: "Starters", dishes: { burrata: "Burrata, peach, basil", soup: "Chilled tomato soup", croquetas: "Ham croquetas" } },
  { label: "Mains", dishes: { risotto: "Wild mushroom risotto", bream: "Grilled sea bream", lamb: "Slow lamb shoulder" } },
  { label: "Desserts", dishes: { tart: "Lemon tart", affogato: "Affogato" } },
]

const dishLabels = Object.assign({}, ...courses.map((course) => course.dishes)) as Record<string, string>

const sorts = { newest: "Newest", name: "Name", price: "Price", popular: "Popularity" }

const dishes = [
  { name: "Wild mushroom risotto", price: 16.5, added: 3, orders: 41 },
  { name: "Grilled sea bream", price: 22, added: 1, orders: 28 },
  { name: "Burrata, peach, basil", price: 12, added: 2, orders: 55 },
  { name: "Lemon tart", price: 8, added: 4, orders: 19 },
]

type Sort = keyof typeof sorts

const sorted = (sort: Sort) =>
  [...dishes].sort((a, b) => {
    if (sort === "name") return a.name.localeCompare(b.name)
    if (sort === "price") return a.price - b.price
    if (sort === "popular") return b.orders - a.orders
    return a.added - b.added
  })

export default function SelectDemo() {
  const [sort, setSort] = useState<Sort>("newest")

  return (
    <Stages>
      <Stage label="On the page">
        <div className="flex flex-col gap-2 sm:max-w-sm">
          <Select items={repeats} defaultValue="weekdays">
            <SelectLabel>Repeat</SelectLabel>
            <SelectTrigger />
            <SelectContent>
              {Object.entries(repeats).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="m-0 ml-1 text-footnote font-medium text-ink-2">Prep checklist resets at 9:00.</p>
        </div>
        <div className="flex flex-col gap-2 sm:max-w-sm">
          <Select items={{ sunday: "Sunday" }} defaultValue="sunday" disabled>
            <SelectLabel>Closed on</SelectLabel>
            <SelectTrigger />
            <SelectContent>
              <SelectItem value="sunday">Sunday</SelectItem>
            </SelectContent>
          </Select>
          <p className="m-0 ml-1 text-footnote font-medium text-ink-2">Set by the owner of Casa Verde.</p>
        </div>
      </Stage>
      <Stage label="Inside an island" tone="surface">
        <div className="flex flex-col gap-2">
          <Select items={dishLabels}>
            <SelectLabel>Dish of the day</SelectLabel>
            <SelectTrigger placeholder="Choose a dish" />
            <SelectContent>
              {courses.map((course, index) => (
                <SelectGroup key={course.label}>
                  {index > 0 && <SelectSeparator />}
                  <SelectGroupLabel>{course.label}</SelectGroupLabel>
                  {Object.entries(course.dishes).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <h3 className="m-0 text-headline font-semibold">Mains</h3>
            <Select variant="popup" items={sorts} value={sort} onValueChange={(value) => value && setSort(value)}>
              <SelectTrigger aria-label="Sort dishes">
                {(value: Sort) => `Sort: ${sorts[value]}`}
              </SelectTrigger>
              <SelectContent>
                {Object.entries(sorts).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <ul className="m-0 flex list-none flex-col p-0">
            {sorted(sort).map((dish) => (
              <li key={dish.name} className="flex h-11 items-center justify-between gap-3 px-1 [&+&]:shadow-[inset_0_1px_0_var(--pb-line)]">
                <span className="truncate font-medium">{dish.name}</span>
                <span className="text-footnote font-medium text-ink-2 tabular-nums">€{dish.price.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </div>
      </Stage>
    </Stages>
  )
}
