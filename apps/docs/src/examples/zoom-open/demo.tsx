import { Island, IslandLabel, ListRow, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import {
  ZoomOpen,
  ZoomOpenCard,
  ZoomOpenCardImage,
  ZoomOpenContent,
  ZoomOpenDescription,
  ZoomOpenHeaderImage,
  ZoomOpenScreen,
  ZoomOpenTitle,
} from "@plumbago/ui/zoom-open"

const dishes = [
  {
    name: "Burrata with figs",
    time: "10 min",
    photo: "/dishes/burrata.webp",
    story: "A whole burrata torn open at the table, with roasted figs, a drizzle of aged balsamic and torn basil. Served with warm focaccia.",
    ingredients: [
      ["Burrata", "1 large"],
      ["Black figs", "4"],
      ["Aged balsamic", "2 tbsp"],
      ["Basil", "1 handful"],
    ],
  },
  {
    name: "Hand-cut tagliatelle",
    time: "40 min",
    photo: "/dishes/tagliatelle.webp",
    story: "Egg pasta rolled and cut every morning, tossed with brown butter, sage and a heavy grating of parmesan just before it leaves the pass.",
    ingredients: [
      ["00 flour", "300 g"],
      ["Eggs", "3"],
      ["Butter", "80 g"],
      ["Sage", "12 leaves"],
    ],
  },
  {
    name: "Beef tartare",
    time: "15 min",
    photo: "/dishes/tartare.webp",
    story: "Hand-chopped fillet with capers, shallot and a cured yolk, seasoned at the last minute and served with crisp potato.",
    ingredients: [
      ["Beef fillet", "240 g"],
      ["Capers", "1 tbsp"],
      ["Shallot", "1"],
      ["Cured yolk", "2"],
    ],
  },
]

export default function ZoomOpenDemo() {
  return (
    <div className="grid w-full max-w-3xl gap-3 sm:grid-cols-3">
      {dishes.map((dish) => (
        <ZoomOpen key={dish.name}>
          <ZoomOpenCard>
            <ZoomOpenCardImage className="h-32">
              <img src={dish.photo} alt="" />
            </ZoomOpenCardImage>
            <span className="block px-4 py-3">
              <span className="block font-medium">{dish.name}</span>
              <span className="block text-footnote text-ink-2">{dish.time}</span>
            </span>
          </ZoomOpenCard>
          <ZoomOpenScreen>
            <ZoomOpenHeaderImage>
              <img src={dish.photo} alt="" />
            </ZoomOpenHeaderImage>
            <ZoomOpenContent className="grid gap-8 pt-6 pb-16 lg:grid-cols-[minmax(0,1fr)_380px]">
              <div className="flex max-w-read flex-col gap-3">
                <ZoomOpenTitle>{dish.name}</ZoomOpenTitle>
                <ZoomOpenDescription>{dish.story}</ZoomOpenDescription>
                <p className="text-footnote text-ink-3">{dish.time} to cook</p>
              </div>
              <div>
                <IslandLabel>Ingredients</IslandLabel>
                <Island variant="list">
                  {dish.ingredients.map(([name, amount]) => (
                    <ListRow key={name}>
                      <ListRowText>
                        <ListRowTitle>{name}</ListRowTitle>
                      </ListRowText>
                      <ListRowValue>{amount}</ListRowValue>
                    </ListRow>
                  ))}
                </Island>
              </div>
            </ZoomOpenContent>
          </ZoomOpenScreen>
        </ZoomOpen>
      ))}
    </div>
  )
}
