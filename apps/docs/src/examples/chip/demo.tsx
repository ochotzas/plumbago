import { Chip, ChipGroup } from "@plumbago/ui/chip"
import { useState } from "react"

const courses = ["All", "Starters", "Mains", "Desserts", "Drinks"]

export default function ChipDemo() {
  const [value, setValue] = useState(["Mains"])
  return (
    <ChipGroup value={value} onValueChange={(next) => setValue(next.length > 0 ? next : value)} aria-label="Course">
      {courses.map((course) => (
        <Chip key={course} value={course}>
          {course}
        </Chip>
      ))}
    </ChipGroup>
  )
}
