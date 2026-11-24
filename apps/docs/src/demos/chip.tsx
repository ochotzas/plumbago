import { Chip, ChipGroup } from "@plumbago/ui/chip"
import { useState } from "react"
import { Stage, Stages } from "../site/stage.tsx"

export const order = 50

const icon = "fill-none stroke-current"

function LeafIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={icon} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14" />
      <path d="M5 19c3-4 6-7 9-9" />
    </svg>
  )
}

function FlameIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={icon} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9Z" />
    </svg>
  )
}

const courses = ["All", "Starters", "Mains", "Desserts", "Drinks"]

function CourseFilter() {
  const [value, setValue] = useState<string[]>(["Mains"])
  return (
    <ChipGroup value={value} onValueChange={(next) => setValue(next.length ? next : value)} aria-label="Course">
      {courses.map((course) => (
        <Chip key={course} value={course}>
          {course}
        </Chip>
      ))}
    </ChipGroup>
  )
}

export default function ChipDemo() {
  return (
    <Stages>
      <Stage label="Single-select row">
        <CourseFilter />
      </Stage>
      <Stage label="Single-select row, inside an island" tone="surface">
        <CourseFilter />
      </Stage>
      <Stage label="Toggles with icons">
        <div className="flex flex-wrap gap-2">
          <Chip defaultPressed>
            <LeafIcon />
            Vegetarian
          </Chip>
          <Chip>
            <FlameIcon />
            Spicy
          </Chip>
          <Chip disabled>Gluten free</Chip>
        </div>
      </Stage>
      <Stage label="Toggles inside an island" tone="surface">
        <div className="flex flex-wrap gap-2">
          <Chip defaultPressed>
            <LeafIcon />
            Vegetarian
          </Chip>
          <Chip>
            <FlameIcon />
            Spicy
          </Chip>
          <Chip disabled>Gluten free</Chip>
        </div>
      </Stage>
    </Stages>
  )
}
