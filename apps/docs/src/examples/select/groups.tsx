import { Select, SelectContent, SelectGroup, SelectGroupLabel, SelectItem, SelectLabel, SelectSeparator, SelectTrigger } from "@plumbago/ui/select"

const courses = [
  { label: "Starters", dishes: { burrata: "Burrata, peach, basil", soup: "Chilled tomato soup" } },
  { label: "Mains", dishes: { risotto: "Wild mushroom risotto", bream: "Grilled sea bream" } },
  { label: "Desserts", dishes: { tart: "Lemon tart", affogato: "Affogato" } },
]

const dishLabels: Record<string, string> = Object.assign({}, ...courses.map((course) => course.dishes))

export default function SelectGroups() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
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
  )
}
