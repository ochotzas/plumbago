import { Island, ListRow, ListRowChevron, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { PageSwap } from "@plumbago/ui/page-stack"
import { useState } from "react"

const dishes = [
  {
    slug: "risotto",
    title: "Wild mushroom risotto",
    price: "€21.00",
    note: "Carnaroli rice, wild mushrooms, parmesan and a little thyme.",
    allergens: "Dairy, celery",
  },
  {
    slug: "sea-bass",
    title: "Sea bass with fennel",
    price: "€26.00",
    note: "Pan-seared sea bass on shaved fennel with a lemon butter.",
    allergens: "Fish, dairy",
  },
  { slug: "lamb", title: "Lamb shoulder", price: "€28.50", note: "Slow-cooked for six hours, with white beans and rosemary.", allergens: "None" },
  {
    slug: "gnocchi",
    title: "Gnocchi with sage butter",
    price: "€18.00",
    note: "Potato gnocchi, browned sage butter and aged pecorino.",
    allergens: "Gluten, dairy, egg",
  },
]

export default function PageStackListAndDetail() {
  const [slug, setSlug] = useState("risotto")
  const dish = dishes.find((entry) => entry.slug === slug) ?? dishes[0]

  return (
    <div className="@container w-full">
      <div className="grid gap-6 @xl:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
        <Island variant="list" className="self-start">
          {dishes.map((entry) => (
            <ListRow
              key={entry.slug}
              aria-current={entry.slug === slug ? "true" : undefined}
              className="aria-[current=true]:bg-press"
              render={<button type="button" onClick={() => setSlug(entry.slug)} />}
            >
              <ListRowText>
                <ListRowTitle>{entry.title}</ListRowTitle>
              </ListRowText>
              <ListRowValue>
                {entry.price}
                <ListRowChevron />
              </ListRowValue>
            </ListRow>
          ))}
        </Island>
        <PageSwap pageKey={slug} className="flex flex-col gap-4 py-2">
          <h2 className="text-title1 font-bold text-ink">{dish?.title}</h2>
          <p className="max-w-read text-body text-ink-2">{dish?.note}</p>
          <Island variant="list">
            <ListRow>
              <ListRowText>
                <ListRowTitle>Price</ListRowTitle>
              </ListRowText>
              <ListRowValue>{dish?.price}</ListRowValue>
            </ListRow>
            <ListRow>
              <ListRowText>
                <ListRowTitle>Allergens</ListRowTitle>
              </ListRowText>
              <ListRowValue>{dish?.allergens}</ListRowValue>
            </ListRow>
          </Island>
        </PageSwap>
      </div>
    </div>
  )
}
