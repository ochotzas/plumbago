import { Island, ListRow, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { ScrollFade } from "@plumbago/ui/scroll-fade"

const tasks = [
  ["Order oat milk", "Today"],
  ["Prep tomato sauce", "Today"],
  ["Update the lunch menu", "Today"],
  ["Call the fish supplier", "Tomorrow"],
  ["Reply to catering request", "Tomorrow"],
  ["Count the wine cellar", "Wed"],
  ["Schedule weekend staff", "Wed"],
  ["Descale the espresso machine", "Thu"],
  ["Print new allergen cards", "Thu"],
  ["Book the pest inspection", "Fri"],
  ["Photograph the new desserts", "Fri"],
  ["Renew the food handler licence", "Sat"],
  ["Review last month's waste", "Sun"],
  ["Plan the autumn tasting menu", "Mon"],
  ["Reorder takeaway boxes", "Mon"],
]

export default function ScrollFadeDemo() {
  return (
    <Island variant="list" className="w-full max-w-md">
      <ScrollFade className="h-72">
        {tasks.map(([title, due]) => (
          <ListRow key={title}>
            <ListRowText>
              <ListRowTitle>{title}</ListRowTitle>
            </ListRowText>
            <ListRowValue>{due}</ListRowValue>
          </ListRow>
        ))}
      </ScrollFade>
    </Island>
  )
}
