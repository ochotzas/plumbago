import { Island, ListRow, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { Select, SelectContent, SelectItem, SelectTrigger } from "@plumbago/ui/select"
import { useState } from "react"

const sorts = { popular: "Popularity", name: "Name", price: "Price" }

type Sort = keyof typeof sorts

const dishes = [
  { name: "Grilled sea bream", price: 24, orders: 41 },
  { name: "Burrata, peach, basil", price: 12, orders: 58 },
  { name: "Wild mushroom risotto", price: 19, orders: 33 },
  { name: "Lemon tart", price: 8, orders: 47 },
]

const orderBy: Record<Sort, (a: (typeof dishes)[number], b: (typeof dishes)[number]) => number> = {
  popular: (a, b) => b.orders - a.orders,
  name: (a, b) => a.name.localeCompare(b.name),
  price: (a, b) => a.price - b.price,
}

export default function SelectPopUpButton() {
  const [sort, setSort] = useState<Sort>("popular")
  const sorted = [...dishes].sort(orderBy[sort])
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex items-center justify-between gap-3 px-1">
        <h3 className="text-title2 font-bold text-ink">Menu</h3>
        <Select variant="popup" items={sorts} value={sort} onValueChange={(value) => value && setSort(value)}>
          <SelectTrigger aria-label="Sort dishes">{(value: Sort) => `Sort: ${sorts[value]}`}</SelectTrigger>
          <SelectContent>
            {Object.entries(sorts).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Island variant="list" key={sort}>
        {sorted.map((dish, index) => (
          <ListRow
            key={dish.name}
            style={{ transitionDelay: `${index * 30}ms` }}
            className="transition-[opacity,filter,translate,scale] duration-spring ease-spring starting:opacity-0 motion-safe:starting:translate-y-1.5 motion-safe:starting:scale-98 motion-safe:starting:blur-[8px]"
          >
            <ListRowText>
              <ListRowTitle>{dish.name}</ListRowTitle>
            </ListRowText>
            <ListRowValue className="tabular-nums">€{dish.price}</ListRowValue>
          </ListRow>
        ))}
      </Island>
    </div>
  )
}
