import { Chip, ChipGroup } from "@plumbago/ui/chip"
import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { ScrollFade } from "@plumbago/ui/scroll-fade"
import { useState } from "react"

const courses = ["All", "Starters", "Mains", "Desserts", "Drinks"]

const dishes = [
  { name: "Burrata with peaches", course: "Starters", note: "Basil, olive oil", price: "€12" },
  { name: "Charred aubergine", course: "Starters", note: "Tahini, pomegranate", price: "€11" },
  { name: "Slow-roasted lamb", course: "Mains", note: "Rosemary, white beans", price: "€26" },
  { name: "Mushroom risotto", course: "Mains", note: "Parmesan, thyme", price: "€19" },
  { name: "Fig tart", course: "Desserts", note: "Mascarpone", price: "€9" },
  { name: "Blood orange spritz", course: "Drinks", note: "Aperol, prosecco", price: "€10" },
]

export default function ChipDemo() {
  const [value, setValue] = useState(["Mains"])
  const course = value[0]
  const shown = course === "All" ? dishes : dishes.filter((dish) => dish.course === course)
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <ScrollFade orientation="horizontal">
        <ChipGroup className="my-0 px-0.5" value={value} onValueChange={(next) => setValue(next.length > 0 ? next : value)} aria-label="Course">
          {courses.map((item) => (
            <Chip key={item} value={item}>
              {item}
            </Chip>
          ))}
        </ChipGroup>
      </ScrollFade>
      <Island variant="list" key={course}>
        {shown.map((dish, index) => (
          <ListRow
            key={dish.name}
            style={{ transitionDelay: `${index * 30}ms` }}
            className="transition-[opacity,filter,translate,scale,background-color] duration-spring ease-spring starting:translate-y-1.5 starting:scale-98 starting:opacity-0 starting:blur-[8px] motion-reduce:starting:translate-y-0 motion-reduce:starting:scale-100 motion-reduce:starting:blur-none"
          >
            <ListRowText>
              <ListRowTitle>{dish.name}</ListRowTitle>
              <ListRowSubtitle>{dish.note}</ListRowSubtitle>
            </ListRowText>
            <ListRowValue className="tabular-nums">{dish.price}</ListRowValue>
          </ListRow>
        ))}
      </Island>
    </div>
  )
}
