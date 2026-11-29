import { Button } from "@plumbago/ui/button"
import { Island, ListRow, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"

const order = [
  { dish: "Charred aubergine", price: "€14" },
  { dish: "Slow-roasted lamb", price: "€26" },
  { dish: "Fig tart", price: "€9" },
]

export default function ButtonFullWidth() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Island variant="list">
        {order.map((item) => (
          <ListRow key={item.dish}>
            <ListRowText>
              <ListRowTitle>{item.dish}</ListRowTitle>
            </ListRowText>
            <ListRowValue className="tabular-nums">{item.price}</ListRowValue>
          </ListRow>
        ))}
      </Island>
      <Button size="lg" className="w-full">
        Send to kitchen
      </Button>
    </div>
  )
}
