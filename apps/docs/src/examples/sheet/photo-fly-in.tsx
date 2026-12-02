import { Button } from "@plumbago/ui/button"
import { Island, IslandLabel, ListRow, ListRowChevron, ListRowSubtitle, ListRowText, ListRowThumb, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetPhoto, SheetPushBack, SheetTitle } from "@plumbago/ui/sheet"
import { useState } from "react"

const dishes = [
  {
    name: "Burrata with blood orange",
    note: "Basil oil, black pepper",
    price: "€14.50",
    photo: "/dishes/burrata.webp",
    description: "Creamy burrata on blood orange, finished with basil oil and cracked pepper.",
  },
  {
    name: "Beef tartare",
    note: "Egg yolk, capers",
    price: "€16.00",
    photo: "/dishes/tartare.webp",
    description: "Hand-cut beef with egg yolk and capers, served with warm toasted bread.",
  },
  {
    name: "Roasted beet salad",
    note: "Goat cheese, walnuts",
    price: "€11.00",
    photo: "/dishes/beet-salad.webp",
    description: "Roasted beets with soft goat cheese, walnuts and bitter leaves.",
  },
  {
    name: "Tagliatelle al pomodoro",
    note: "Parmesan, basil",
    price: "€15.00",
    photo: "/dishes/tagliatelle.webp",
    description: "Fresh tagliatelle in slow-cooked tomato sauce with parmesan and basil.",
  },
]

export default function SheetPhotoFlyIn() {
  const [open, setOpen] = useState(false)
  const [dish, setDish] = useState<(typeof dishes)[number] | null>(null)
  const [source, setSource] = useState<HTMLElement | null>(null)
  return (
    <div className="w-full max-w-[390px] overflow-hidden rounded-xl border border-line">
      <SheetPushBack className="flex h-[560px] flex-col gap-4 p-gutter pt-8">
        <h2 className="text-title2 font-semibold">Menu</h2>
        <div>
          <IslandLabel>Starters and pasta</IslandLabel>
          <Island variant="list">
            {dishes.map((item) => (
              <ListRow
                key={item.name}
                render={<button type="button" />}
                onClick={(event) => {
                  setDish(item)
                  setSource(event.currentTarget)
                  setOpen(true)
                }}
              >
                <ListRowThumb>
                  <img src={item.photo} alt="" />
                </ListRowThumb>
                <ListRowText>
                  <ListRowTitle>{item.name}</ListRowTitle>
                  <ListRowSubtitle>{item.note}</ListRowSubtitle>
                </ListRowText>
                <ListRowValue>{item.price}</ListRowValue>
                <ListRowChevron />
              </ListRow>
            ))}
          </Island>
        </div>
        <Sheet open={open} onOpenChange={setOpen} photoSource={source}>
          <SheetContent>
            {dish && (
              <>
                <SheetPhoto>
                  <img src={dish.photo} alt={dish.name} />
                </SheetPhoto>
                <SheetHeader>
                  <SheetTitle>{dish.name}</SheetTitle>
                  <SheetDescription>{dish.price}</SheetDescription>
                </SheetHeader>
                <p className="text-body text-ink-2">{dish.description}</p>
                <SheetFooter>
                  <SheetClose render={<Button size="lg" />}>Add to order</SheetClose>
                </SheetFooter>
              </>
            )}
          </SheetContent>
        </Sheet>
      </SheetPushBack>
    </div>
  )
}
