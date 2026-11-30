import { Island, ListRow, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { Separator } from "@plumbago/ui/separator"

const dishes = [
  { name: "Burrata, peach, basil", price: "€12.00" },
  { name: "Grilled sea bream", price: "€24.00" },
  { name: "Lemon tart", price: "€8.00" },
]

export default function SeparatorInset() {
  return (
    <Island variant="list" className="w-full max-w-sm">
      <div className="flex flex-col gap-0.5 px-4 pt-4 pb-3">
        <h3 className="text-headline font-semibold text-ink">Table 12</h3>
        <p className="text-footnote text-ink-2">Two guests · seated 19:40</p>
      </div>
      <Separator inset />
      {dishes.map((dish) => (
        <ListRow key={dish.name}>
          <ListRowText>
            <ListRowTitle>{dish.name}</ListRowTitle>
          </ListRowText>
          <ListRowValue className="tabular-nums">{dish.price}</ListRowValue>
        </ListRow>
      ))}
    </Island>
  )
}
