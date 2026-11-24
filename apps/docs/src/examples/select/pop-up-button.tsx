import { Select, SelectContent, SelectItem, SelectTrigger } from "@plumbago/ui/select"
import { useState } from "react"

const sorts = { newest: "Newest", name: "Name", price: "Price", popular: "Popularity" }

type Sort = keyof typeof sorts

export default function SelectPopUpButton() {
  const [sort, setSort] = useState<Sort>("newest")
  return (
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
  )
}
