import { BlurSwap } from "@plumbago/lib/blur-swap"
import { IslandLabel, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { ReorderGrip, ReorderList, ReorderRow } from "@plumbago/ui/reorder-list"
import { Toaster, toast } from "@plumbago/ui/toast"
import { useState } from "react"

const startingCourses = ["Mezze", "Grilled sea bream", "Lamb kleftiko", "Baklava", "Greek coffee"]

export default function ReorderListCourseOrder() {
  const [courses, setCourses] = useState(startingCourses)

  const moveCourse = (from: number, to: number) => {
    const next = [...courses]
    const [moved] = next.splice(from, 1)
    if (!moved) return
    next.splice(to, 0, moved)
    setCourses(next)
    toast({
      title: `${moved} moved to course ${to + 1}`,
      action: { label: "Undo", onClick: () => setCourses(courses) },
    })
  }

  return (
    <div className="w-full max-w-md">
      <Toaster />
      <IslandLabel>Tasting menu</IslandLabel>
      <ReorderList onReorder={moveCourse}>
        {courses.map((course, index) => (
          <ReorderRow key={course}>
            <ListRowText>
              <ListRowTitle>{course}</ListRowTitle>
            </ListRowText>
            <ListRowValue>
              <BlurSwap text={`Course ${index + 1}`} className="w-16 text-right" />
            </ListRowValue>
            <ReorderGrip aria-label={`Reorder ${course}`} />
          </ReorderRow>
        ))}
      </ReorderList>
    </div>
  )
}
