import { Checkbox, CheckboxGroup } from "@plumbago/ui/checkbox"
import { useState } from "react"

const stations = [
  { value: "grill", label: "Grill" },
  { value: "pastry", label: "Pastry" },
  { value: "bar", label: "Bar" },
]

export default function CheckboxGroupWithParent() {
  const [value, setValue] = useState(["grill"])
  return (
    <CheckboxGroup aria-labelledby="stations-label" value={value} onValueChange={setValue} allValues={stations.map((station) => station.value)}>
      <label id="stations-label" className="flex h-11 items-center gap-3 font-semibold">
        <Checkbox parent />
        All stations
      </label>
      {stations.map((station) => (
        <label key={station.value} className="ml-9 flex h-11 items-center gap-3">
          <Checkbox value={station.value} />
          {station.label}
        </label>
      ))}
    </CheckboxGroup>
  )
}
