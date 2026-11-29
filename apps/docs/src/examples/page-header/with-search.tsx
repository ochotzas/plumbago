import { SearchInput } from "@plumbago/ui/input"
import { Island, ListRow, ListRowSubtitle, ListRowText, ListRowTitle, ListRowValue } from "@plumbago/ui/island"
import { PageHeader, PageHeaderBar, PageHeaderTitle } from "@plumbago/ui/page-header"
import { useState } from "react"

const dishes = [
  { name: "Burrata with blood orange", course: "Starter", price: "€14.50" },
  { name: "Beef tartare", course: "Starter", price: "€16.00" },
  { name: "Roasted beet salad", course: "Starter", price: "€11.00" },
  { name: "Wild mushroom risotto", course: "Main", price: "€21.00" },
  { name: "Sea bass with fennel", course: "Main", price: "€26.00" },
  { name: "Lamb shoulder", course: "Main", price: "€28.50" },
  { name: "Gnocchi with sage butter", course: "Main", price: "€18.00" },
  { name: "Charred cabbage", course: "Side", price: "€13.00" },
  { name: "Tiramisu", course: "Dessert", price: "€9.00" },
  { name: "Fig tart", course: "Dessert", price: "€9.50" },
  { name: "Lemon sorbet", course: "Dessert", price: "€7.00" },
]

export default function PageHeaderWithSearch() {
  const [query, setQuery] = useState("")
  const shown = dishes.filter((dish) => dish.name.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <div className="h-[560px] w-full max-w-[390px] overflow-y-auto overscroll-contain rounded-xl border border-line bg-bg">
      <PageHeader>
        <PageHeaderBar />
        <PageHeaderTitle>Menu</PageHeaderTitle>
        <div className="mx-auto flex max-w-app flex-col gap-4 px-gutter pb-6">
          <SearchInput placeholder="Search dishes" aria-label="Search dishes" value={query} onChange={(event) => setQuery(event.target.value)} />
          {shown.length > 0 ? (
            <Island variant="list">
              {shown.map((dish) => (
                <ListRow key={dish.name}>
                  <ListRowText>
                    <ListRowTitle>{dish.name}</ListRowTitle>
                    <ListRowSubtitle>{dish.course}</ListRowSubtitle>
                  </ListRowText>
                  <ListRowValue>{dish.price}</ListRowValue>
                </ListRow>
              ))}
            </Island>
          ) : (
            <p className="px-4 text-footnote text-ink-2 transition-[opacity,filter] duration-spring ease-spring starting:opacity-0 motion-safe:starting:blur-[4px]">
              No dish called “{query.trim()}”.
            </p>
          )}
        </div>
      </PageHeader>
    </div>
  )
}
