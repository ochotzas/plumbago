import { IslandLabel, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { ReorderGrip, ReorderList, ReorderRow } from "@plumbago/ui/reorder-list"
import { useState } from "react"

const startingCourses = ["Mezze", "Grilled sea bream", "Lamb kleftiko", "Baklava", "Greek coffee"]

export default function ReorderListCourseOrder() {
  const [courses, setCourses] = useState(startingCourses)

  const moveCourse = (from: number, to: number) => {
    setCourses((current) => {
      const next = [...current]
      const [moved] = next.splice(from, 1)
      if (moved) next.splice(to, 0, moved)
      return next
    })
  }

  return (
    <div className="w-full max-w-md">
      <IslandLabel>Tasting menu</IslandLabel>
      <ReorderList onReorder={moveCourse}>
        {courses.map((course, index) => (
          <ReorderRow key={course}>
            <ListRowText>
              <ListRowTitle>{course}</ListRowTitle>
            </ListRowText>
            <ListRowValue>Course {index + 1}</ListRowValue>
            <ReorderGrip aria-label={`Reorder ${course}`} />
          </ReorderRow>
        ))}
      </ReorderList>
    </div>
  )
}
