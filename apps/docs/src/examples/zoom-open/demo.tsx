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
    name: "Wild mushroom risotto",
    time: "35 min",
    tint: "bg-cat-sage-tint",
    story: "Slow-stirred carnaroli with porcini, chestnut mushrooms and a spoon of mascarpone at the end. Finished with parsley oil and aged parmesan.",
    ingredients: [
      ["Carnaroli rice", "320 g"],
      ["Mixed mushrooms", "400 g"],
      ["Vegetable stock", "1.2 l"],
      ["Parmesan", "60 g"],
    ],
  },
  {
    name: "Grilled sea bass",
    time: "25 min",
    tint: "bg-cat-slate-tint",
    story: "Whole fish over charcoal with lemon and thyme, served with charred fennel and a salsa verde that stays sharp.",
    ingredients: [
      ["Sea bass", "2 whole"],
      ["Fennel", "2 bulbs"],
      ["Lemon", "3"],
      ["Salsa verde", "120 ml"],
    ],
  },
  {
    name: "Lemon tart",
    time: "50 min",
    tint: "bg-cat-sand-tint",
    story: "A thin almond crust filled with a set lemon curd, torched just before it leaves the pass.",
    ingredients: [
      ["Lemons", "6"],
      ["Butter", "180 g"],
      ["Eggs", "5"],
      ["Almond flour", "150 g"],
    ],
  },
]

export default function ZoomOpenDemo() {
  return (
    <div className="grid w-full max-w-3xl gap-3 sm:grid-cols-3">
      {dishes.map((dish) => (
        <ZoomOpen key={dish.name}>
          <ZoomOpenCard>
            <ZoomOpenCardImage className={dish.tint} />
            <span className="block px-4 py-3">
              <span className="block font-medium">{dish.name}</span>
              <span className="block text-footnote text-ink-2">{dish.time}</span>
            </span>
          </ZoomOpenCard>
          <ZoomOpenScreen>
            <ZoomOpenHeaderImage className={dish.tint} />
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
