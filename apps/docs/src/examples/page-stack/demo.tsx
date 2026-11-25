import { BackButton } from "@plumbago/ui/back-button"
import { Island, ListRow, ListRowChevron, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { PageHeader, PageHeaderBar, PageHeaderTitle } from "@plumbago/ui/page-header"
import { PageStack } from "@plumbago/ui/page-stack"
import { useState } from "react"

const sections = [
  {
    slug: "starters",
    title: "Starters",
    dishes: [
      { slug: "burrata", title: "Burrata with blood orange", price: "€14.50", note: "Creamy burrata, blood orange, pistachio and a little chilli oil." },
      { slug: "tartare", title: "Beef tartare", price: "€16.00", note: "Hand-cut beef, capers, egg yolk and toasted sourdough." },
      { slug: "beets", title: "Roasted beet salad", price: "€11.00", note: "Roasted beets, goat cheese, walnuts and a honey vinaigrette." },
    ],
  },
  {
    slug: "mains",
    title: "Mains",
    dishes: [
      { slug: "risotto", title: "Wild mushroom risotto", price: "€21.00", note: "Carnaroli rice, wild mushrooms, parmesan and a little thyme." },
      { slug: "sea-bass", title: "Sea bass with fennel", price: "€26.00", note: "Pan-seared sea bass on shaved fennel with a lemon butter." },
      { slug: "lamb", title: "Lamb shoulder", price: "€28.50", note: "Slow-cooked for six hours, with white beans and rosemary." },
      { slug: "gnocchi", title: "Gnocchi with sage butter", price: "€18.00", note: "Potato gnocchi, browned sage butter and aged pecorino." },
    ],
  },
  {
    slug: "desserts",
    title: "Desserts",
    dishes: [
      { slug: "tiramisu", title: "Tiramisu", price: "€9.00", note: "Mascarpone, espresso-soaked savoiardi and dark cocoa." },
      { slug: "sorbet", title: "Lemon sorbet", price: "€7.00", note: "Sicilian lemons, nothing else." },
    ],
  },
]

const parentOf = (path: string) => path.slice(0, path.lastIndexOf("/"))

function Screen({ path, onOpen, onBack }: { path: string; onOpen: (path: string) => void; onBack: () => void }) {
  const [, , sectionSlug, dishSlug] = path.split("/")
  const section = sections.find((entry) => entry.slug === sectionSlug)
  const dish = section?.dishes.find((entry) => entry.slug === dishSlug)

  if (section && dish) {
    return (
      <PageHeader>
        <PageHeaderBar leading={<BackButton onClick={onBack}>{section.title}</BackButton>} />
        <PageHeaderTitle>{dish.title}</PageHeaderTitle>
        <div className="mx-auto flex max-w-app flex-col gap-4 px-gutter pb-6">
          <p className="text-body text-ink-2">{dish.note}</p>
          <Island variant="list">
            <ListRow>
              <ListRowText>
                <ListRowTitle>Price</ListRowTitle>
              </ListRowText>
              <ListRowValue>{dish.price}</ListRowValue>
            </ListRow>
          </Island>
        </div>
      </PageHeader>
    )
  }

  const rows = section
    ? section.dishes.map((entry) => ({ slug: entry.slug, title: entry.title, value: entry.price }))
    : sections.map((entry) => ({ slug: entry.slug, title: entry.title, value: `${entry.dishes.length} dishes` }))

  return (
    <PageHeader>
      <PageHeaderBar leading={section ? <BackButton onClick={onBack}>Menu</BackButton> : null} />
      <PageHeaderTitle>{section ? section.title : "Menu"}</PageHeaderTitle>
      <div className="mx-auto max-w-app px-gutter pb-6">
        <Island variant="list">
          {rows.map((row) => (
            <ListRow key={row.slug} render={<button type="button" onClick={() => onOpen(`${path}/${row.slug}`)} />}>
              <ListRowText>
                <ListRowTitle>{row.title}</ListRowTitle>
              </ListRowText>
              <ListRowValue>
                {row.value}
                <ListRowChevron />
              </ListRowValue>
            </ListRow>
          ))}
        </Island>
      </div>
    </PageHeader>
  )
}

export default function PageStackDemo() {
  const [path, setPath] = useState("/menu")
  const back = () => setPath(parentOf(path))

  return (
    <div className="h-[560px] w-full max-w-[390px] overflow-hidden rounded-xl border border-line">
      <PageStack path={path} onBack={back}>
        <Screen path={path} onOpen={setPath} onBack={back} />
      </PageStack>
    </div>
  )
}
